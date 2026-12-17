/**
 * Pure URL/date/HTTP helpers for the Daily Trace API.
 * Kept free of DOM/Blinko dependencies so they can be tested offline.
 */

import { normalizeBaseUrl } from "./config";

export type ApiErrorKind = "timeout" | "network" | "http" | "aborted" | "invalid" | "server";

export interface ApiErrorOptions {
  status?: number;
  url?: string;
  cause?: unknown;
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly url?: string;

  constructor(kind: ApiErrorKind, message: string, options: ApiErrorOptions = {}) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = options.status;
    this.url = options.url;
    if (options.cause !== undefined) {
      (this as any).cause = options.cause;
    }
  }
}

export interface RecordsQuery {
  q?: string;
  semantic?: string;
  day?: string;
  limit?: number;
}

export interface RequestOptions {
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export const DEFAULT_TIMEOUT_MS = 10000;

const DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Validate a YYYY-MM-DD calendar date (including month/day range).
 */
export function isValidDateString(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = DAY_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Format a Date using local calendar fields (NOT UTC) as YYYY-MM-DD.
 * An invalid date falls back to the current local date.
 */
export function formatLocalDate(date: Date = new Date()): string {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Convert a note timestamp (Date / ISO string / epoch number) to a local
 * YYYY-MM-DD date, falling back to `now` when unparseable.
 */
export function parseLocalDateValue(value: unknown, now: Date = new Date()): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return formatLocalDate(value);
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return formatLocalDate(d);
  }
  if (typeof value === "string" && value.trim()) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return formatLocalDate(d);
  }
  return formatLocalDate(now);
}

/**
 * Build `<base>/records.json` URL with encoded query parameters.
 * Parameters are appended in a stable order: q, semantic, day, limit.
 */
export function buildRecordsJsonUrl(base: string, query: RecordsQuery = {}): string {
  const root = normalizeBaseUrl(base);
  const parts: string[] = [];

  if (typeof query.q === "string") {
    const q = query.q.trim();
    if (q) parts.push(`q=${encodeURIComponent(q)}`);
  }
  if (typeof query.semantic === "string") {
    const semantic = query.semantic.trim();
    if (semantic) parts.push(`semantic=${encodeURIComponent(semantic)}`);
  }
  if (query.day !== undefined && query.day !== null && String(query.day).trim() !== "") {
    const day = String(query.day).trim();
    if (!isValidDateString(day)) {
      throw new RangeError(`Invalid day: expected YYYY-MM-DD, got "${day}"`);
    }
    parts.push(`day=${encodeURIComponent(day)}`);
  }
  if (query.limit !== undefined && query.limit !== null) {
    const limit = Number(query.limit);
    if (!Number.isInteger(limit) || limit <= 0) {
      throw new RangeError(`Invalid limit: expected a positive integer, got "${query.limit}"`);
    }
    parts.push(`limit=${limit}`);
  }

  return parts.length > 0 ? `${root}/records.json?${parts.join("&")}` : `${root}/records.json`;
}

/**
 * Build `<base>/daily/<YYYY-MM-DD>.md`.
 */
export function buildDailyUrl(base: string, date: string): string {
  if (!isValidDateString(date)) {
    throw new RangeError(`Invalid date: expected YYYY-MM-DD, got "${String(date)}"`);
  }
  const root = normalizeBaseUrl(base);
  return `${root}/daily/${date}.md`;
}

export interface BuildFileUrlOptions {
  download?: boolean;
}

/**
 * Build `<base>/files/<encoded attachment id>`.
 * When `fileToken` is non-empty, `?token=<encoded token>` is appended so the
 * backend's optional FILE_ACCESS_TOKEN check can pass. `opts.download` adds
 * `download=1` to force an attachment download.
 */
export function buildFileUrl(
  base: string,
  attachmentId: string,
  fileToken?: string,
  opts: BuildFileUrlOptions = {}
): string {
  const root = normalizeBaseUrl(base);
  const id = encodeURIComponent(String(attachmentId ?? ""));
  const params: string[] = [];
  const token = typeof fileToken === "string" ? fileToken.trim() : "";
  if (token) params.push(`token=${encodeURIComponent(token)}`);
  if (opts.download) params.push("download=1");
  const query = params.length > 0 ? `?${params.join("&")}` : "";
  return `${root}/files/${id}${query}`;
}

function isAbortError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const name = (error as { name?: unknown }).name;
  return name === "AbortError" || name === "TimeoutError";
}

export function apiErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.kind) {
      case "timeout":
        return `请求超时：每日留痕服务在 ${Math.round(DEFAULT_TIMEOUT_MS / 1000)} 秒内未响应，请检查 API 地址与网络。`;
      case "network":
        return "无法连接到每日留痕服务：请检查 API 地址是否正确、服务是否已启动，以及 Blinko 页面跨域访问（CORS）是否已放行。";
      case "http":
        return `每日留痕服务返回错误（HTTP ${error.status ?? "未知"}）。`;
      case "aborted":
        return "请求已取消。";
      case "invalid":
        return error.message || "请求参数无效。";
      case "server":
        return `每日留痕服务返回错误：${error.message || "未知错误"}。`;
    }
  }
  if (error instanceof RangeError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return "发生未知错误，请稍后重试。";
}

/**
 * Fetch a text/markdown response with timeout and normalized error handling.
 */
export async function fetchMarkdown(url: string, options: RequestOptions = {}): Promise<string> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const fetchImpl = options.fetchImpl ?? (typeof fetch !== "undefined" ? fetch.bind(globalThis) : undefined);
  if (!fetchImpl) {
    throw new ApiError("network", "当前环境不支持 fetch。", { url });
  }

  const controller = typeof AbortController !== "undefined" ? new AbortController() : undefined;
  let timedOut = false;
  const timer = controller
    ? setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs)
    : undefined;

  try {
    const response = await fetchImpl(url, {
      method: "GET",
      headers: { Accept: "text/markdown, text/plain, */*" },
      signal: controller?.signal,
    });

    if (!response.ok) {
      let detail = "";
      try {
        detail = (await response.text()).trim().slice(0, 200);
      } catch {
        detail = "";
      }
      throw new ApiError(
        "http",
        `HTTP ${response.status}${detail ? `: ${detail}` : ""}`,
        { status: response.status, url }
      );
    }

    return await response.text();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (isAbortError(error)) {
      if (timedOut) {
        throw new ApiError("timeout", `Request timed out after ${timeoutMs}ms`, { url, cause: error });
      }
      throw new ApiError("aborted", "Request was aborted", { url, cause: error });
    }
    throw new ApiError(
      "network",
      `Network request failed: ${error instanceof Error ? error.message : String(error)}`,
      { url, cause: error }
    );
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * Fetch a JSON response with timeout and normalized error handling.
 * Non-2xx responses and `{ ok: false, error }` payloads become ApiErrors.
 */
export async function fetchJson(url: string, options: RequestOptions = {}): Promise<unknown> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const fetchImpl = options.fetchImpl ?? (typeof fetch !== "undefined" ? fetch.bind(globalThis) : undefined);
  if (!fetchImpl) {
    throw new ApiError("network", "当前环境不支持 fetch。", { url });
  }

  const controller = typeof AbortController !== "undefined" ? new AbortController() : undefined;
  let timedOut = false;
  const timer = controller
    ? setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs)
    : undefined;

  try {
    const response = await fetchImpl(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller?.signal,
    });

    if (!response.ok) {
      let detail = "";
      try {
        detail = (await response.text()).trim().slice(0, 200);
      } catch {
        detail = "";
      }
      throw new ApiError(
        "http",
        `HTTP ${response.status}${detail ? `: ${detail}` : ""}`,
        { status: response.status, url }
      );
    }

    let parsed: unknown;
    try {
      parsed = await response.json();
    } catch (error) {
      throw new ApiError("invalid", "每日留痕服务返回的不是有效 JSON。", {
        url,
        cause: error,
      });
    }

    if (parsed && typeof parsed === "object" && (parsed as { ok?: unknown }).ok === false) {
      const message = (parsed as { error?: unknown }).error;
      throw new ApiError(
        "server",
        typeof message === "string" && message.trim() ? message.trim() : "服务处理失败",
        { url }
      );
    }

    return parsed;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (isAbortError(error)) {
      if (timedOut) {
        throw new ApiError("timeout", `Request timed out after ${timeoutMs}ms`, { url, cause: error });
      }
      throw new ApiError("aborted", "Request was aborted", { url, cause: error });
    }
    throw new ApiError(
      "network",
      `Network request failed: ${error instanceof Error ? error.message : String(error)}`,
      { url, cause: error }
    );
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export async function searchRecordsJson(
  base: string,
  query: RecordsQuery = {},
  options: RequestOptions = {}
): Promise<unknown> {
  const url = buildRecordsJsonUrl(base, query);
  return fetchJson(url, options);
}

export async function fetchDaily(
  base: string,
  date: string,
  options: RequestOptions = {}
): Promise<string> {
  const url = buildDailyUrl(base, date);
  return fetchMarkdown(url, options);
}
