import { describe, expect, test } from "bun:test";
import {
  ApiError,
  apiErrorMessage,
  buildDailyUrl,
  buildFileUrl,
  buildRecordsJsonUrl,
  fetchDaily,
  fetchJson,
  fetchMarkdown,
  formatLocalDate,
  isValidDateString,
  parseLocalDateValue,
  searchRecordsJson,
} from "../src/core/api";
import { DEFAULT_API_BASE, normalizeBaseUrl } from "../src/core/config";

describe("URL building", () => {
  test("normalizes base URL by trimming and removing trailing slashes", () => {
    expect(normalizeBaseUrl("  http://192.168.3.165:8787/  ")).toBe("http://192.168.3.165:8787");
    expect(normalizeBaseUrl("http://192.168.3.165:8787///")).toBe("http://192.168.3.165:8787");
    expect(normalizeBaseUrl("https://example.com/api/")).toBe("https://example.com/api");
    expect(normalizeBaseUrl("http://x:8787")).toBe("http://x:8787");
  });

  test("falls back to default for empty or non-string base", () => {
    expect(normalizeBaseUrl("", "http://fallback")).toBe("http://fallback");
    expect(normalizeBaseUrl("   ")).toBe(DEFAULT_API_BASE);
    expect(normalizeBaseUrl(undefined)).toBe(DEFAULT_API_BASE);
    expect(normalizeBaseUrl("///")).toBe(DEFAULT_API_BASE);
  });

  test("builds records.json URL with encoded CJK query and stable parameter order", () => {
    const url = buildRecordsJsonUrl("http://192.168.3.165:8787/", {
      q: "每日 留痕&测试",
      semantic: "会议记录",
      day: "2026-12-17",
      limit: 20,
    });
    expect(url).toBe(
      "http://192.168.3.165:8787/records.json?q=%E6%AF%8F%E6%97%A5%20%E7%95%99%E7%97%95%26%E6%B5%8B%E8%AF%95&semantic=%E4%BC%9A%E8%AE%AE%E8%AE%B0%E5%BD%95&day=2026-12-17&limit=20"
    );
  });

  test("omits empty parameters and supports day-only browse queries", () => {
    expect(buildRecordsJsonUrl("http://h:8787", {})).toBe("http://h:8787/records.json");
    expect(buildRecordsJsonUrl("http://h:8787", { q: "  ", day: "2026-01-05" })).toBe(
      "http://h:8787/records.json?day=2026-01-05"
    );
    expect(buildRecordsJsonUrl("http://h:8787", { q: "a+b?c" })).toBe(
      "http://h:8787/records.json?q=a%2Bb%3Fc"
    );
  });

  test("rejects invalid day and limit values", () => {
    expect(() => buildRecordsJsonUrl("http://h:8787", { day: "2026/12/17" })).toThrow(RangeError);
    expect(() => buildRecordsJsonUrl("http://h:8787", { day: "2026-02-30" })).toThrow(RangeError);
    expect(() => buildRecordsJsonUrl("http://h:8787", { limit: 0 })).toThrow(RangeError);
    expect(() => buildRecordsJsonUrl("http://h:8787", { limit: 1.5 })).toThrow(RangeError);
    expect(() => buildRecordsJsonUrl("http://h:8787", { limit: -2 })).toThrow(RangeError);
  });

  test("builds daily URL and validates the date", () => {
    expect(buildDailyUrl("http://h:8787/", "2026-12-17")).toBe("http://h:8787/daily/2026-12-17.md");
    expect(() => buildDailyUrl("http://h:8787", "2026-13-01")).toThrow(RangeError);
    expect(() => buildDailyUrl("http://h:8787", "today")).toThrow(RangeError);
  });

  test("isValidDateString checks real calendar dates", () => {
    expect(isValidDateString("2026-12-17")).toBe(true);
    expect(isValidDateString("2024-02-29")).toBe(true);
    expect(isValidDateString("2025-02-29")).toBe(false);
    expect(isValidDateString("2026-1-1")).toBe(false);
    expect(isValidDateString(20261217)).toBe(false);
  });
});

describe("local date formatting", () => {
  test("formats using local date components rather than UTC", () => {
    const localMidnight = new Date(2026, 11, 17, 0, 5, 0);
    expect(formatLocalDate(localMidnight)).toBe("2026-12-17");
    const late = new Date(2026, 0, 2, 23, 59, 0);
    expect(formatLocalDate(late)).toBe("2026-01-02");
  });

  test("pads month and day", () => {
    expect(formatLocalDate(new Date(2026, 0, 5, 12, 0, 0))).toBe("2026-01-05");
  });

  test("parses note date values and falls back to now", () => {
    const now = new Date(2026, 5, 10, 12, 0, 0);
    expect(parseLocalDateValue(new Date(2026, 4, 9, 8, 0, 0), now)).toBe("2026-05-09");
    expect(parseLocalDateValue(new Date(2026, 4, 9, 8, 0, 0).toISOString(), now)).toBe("2026-05-09");
    expect(parseLocalDateValue("not-a-date", now)).toBe("2026-06-10");
    expect(parseLocalDateValue(undefined, now)).toBe("2026-06-10");
  });
});

describe("JSON records client", () => {
  const sample = {
    ok: true,
    query: { q: "翁奇村", semantic: null, day: null, limit: 20 },
    query_summary: "关键词=翁奇村",
    total: 1,
    returned: 1,
    records: [
      {
        id: "r1",
        day: "2026-12-17",
        kind: "pdf",
        status: "done",
        title: "翁奇村调研",
        highlights: [{ field: "summary", label: "摘要", text: "x", excerpt: "…翁奇村…" }],
        entities: [{ field: "place", value: "翁奇村" }],
        attachments: [],
        entity_total: 17,
        attachment_total: 5,
      },
    ],
  };

  test("searchRecordsJson requests /records.json with JSON accept header", async () => {
    let seenUrl = "";
    let seenInit: any;
    const fetchImpl: typeof fetch = (async (input: any, init: any) => {
      seenUrl = String(input);
      seenInit = init;
      return new Response(JSON.stringify(sample), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }) as unknown as typeof fetch;

    const parsed = await searchRecordsJson(
      "http://h:8787/",
      { q: "翁奇村", day: "2026-12-17", limit: 20 },
      { fetchImpl }
    );
    expect(parsed).toEqual(sample);
    expect(seenUrl).toBe(
      "http://h:8787/records.json?q=%E7%BF%81%E5%A5%87%E6%9D%91&day=2026-12-17&limit=20"
    );
    expect(seenInit.method).toBe("GET");
    expect(seenInit.headers.Accept).toBe("application/json");
    expect(seenInit.signal).toBeTruthy();
  });

  test("returns empty result payload unchanged", async () => {
    const empty = { ok: true, total: 0, returned: 0, records: [] };
    const fetchImpl: typeof fetch = (async () =>
      new Response(JSON.stringify(empty), { status: 200 })) as unknown as typeof fetch;
    expect(await searchRecordsJson("http://h:8787", { q: "none" }, { fetchImpl })).toEqual(empty);
  });

  test("ok:false payload becomes ApiError(kind=server) with friendly message", async () => {
    const fetchImpl: typeof fetch = (async () =>
      new Response(JSON.stringify({ ok: false, error: "搜索服务内部异常" }), {
        status: 200,
      })) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await searchRecordsJson("http://h:8787", { q: "x" }, { fetchImpl });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).kind).toBe("server");
    const msg = apiErrorMessage(caught);
    expect(msg).toContain("搜索服务内部异常");
  });

  test("non-2xx response becomes ApiError(kind=http) with status", async () => {
    const fetchImpl: typeof fetch = (async () =>
      new Response('{"ok":false,"error":"bad gateway"}', { status: 502 })) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await searchRecordsJson("http://h:8787", { q: "x" }, { fetchImpl });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).kind).toBe("http");
    expect((caught as ApiError).status).toBe(502);
    expect(apiErrorMessage(caught)).toContain("HTTP 502");
  });

  test("invalid JSON body becomes ApiError(kind=invalid)", async () => {
    const fetchImpl: typeof fetch = (async () =>
      new Response("not json", { status: 200 })) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await fetchJson("http://h:8787/records.json", { fetchImpl });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).kind).toBe("invalid");
    expect(apiErrorMessage(caught)).toContain("JSON");
  });

  test("network failure and timeout are normalized for JSON requests", async () => {
    const networkFetch: typeof fetch = (async () => {
      throw new TypeError("Failed to fetch");
    }) as unknown as typeof fetch;
    let networkErr: unknown;
    try {
      await fetchJson("http://h:8787/records.json", { fetchImpl: networkFetch });
    } catch (err) {
      networkErr = err;
    }
    expect((networkErr as ApiError).kind).toBe("network");
    expect(apiErrorMessage(networkErr)).toContain("CORS");

    const timeoutFetch: typeof fetch = ((_input: any, init: any) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const err = new Error("aborted");
          err.name = "AbortError";
          reject(err);
        });
      })) as unknown as typeof fetch;
    let timeoutErr: unknown;
    try {
      await fetchJson("http://h:8787/records.json", { fetchImpl: timeoutFetch, timeoutMs: 20 });
    } catch (err) {
      timeoutErr = err;
    }
    expect((timeoutErr as ApiError).kind).toBe("timeout");
    expect(apiErrorMessage(timeoutErr)).toContain("请求超时");
  });
});

describe("fetchMarkdown error handling", () => {
  test("returns markdown text on success", async () => {
    let seenUrl = "";
    let seenMethod = "";
    const fetchImpl: typeof fetch = (async (input: any, init: any) => {
      seenUrl = String(input);
      seenMethod = init?.method;
      return new Response("# 结果\n\n- [2026-12-17 09:00 a.md] 示例", {
        status: 200,
        headers: { "Content-Type": "text/markdown" },
      });
    }) as unknown as typeof fetch;

    const text = await fetchMarkdown("http://h:8787/daily/2026-12-17.md", { fetchImpl });
    expect(text).toBe("# 结果\n\n- [2026-12-17 09:00 a.md] 示例");
    expect(seenUrl).toBe("http://h:8787/daily/2026-12-17.md");
    expect(seenMethod).toBe("GET");
  });

  test("fetchDaily hits the expected daily markdown URL", async () => {
    const calls: string[] = [];
    const fetchImpl: typeof fetch = (async (input: any) => {
      calls.push(String(input));
      return new Response("# 日报", { status: 200 });
    }) as unknown as typeof fetch;

    expect(await fetchDaily("http://h:8787", "2026-12-17", { fetchImpl })).toBe("# 日报");
    expect(calls[0]).toBe("http://h:8787/daily/2026-12-17.md");
  });

  test("HTTP error becomes ApiError(kind=http) with status", async () => {
    const fetchImpl: typeof fetch = (async () =>
      new Response("daily summary not found\n", { status: 404, statusText: "Not Found" })) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await fetchDaily("http://h:8787", "2026-12-17", { fetchImpl });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    const apiErr = caught as ApiError;
    expect(apiErr.kind).toBe("http");
    expect(apiErr.status).toBe(404);
    expect(apiErrorMessage(apiErr)).toContain("HTTP 404");
  });

  test("network failure becomes ApiError(kind=network)", async () => {
    const fetchImpl: typeof fetch = (async () => {
      throw new TypeError("Failed to fetch");
    }) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await fetchDaily("http://h:8787", "2026-12-17", { fetchImpl });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    const apiErr = caught as ApiError;
    expect(apiErr.kind).toBe("network");
    const msg = apiErrorMessage(apiErr);
    expect(msg).toContain("无法连接");
    expect(msg).toContain("CORS");
  });

  test("request timeout becomes ApiError(kind=timeout)", async () => {
    const fetchImpl: typeof fetch = ((_input: any, init: any) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const err = new Error("The operation was aborted");
          err.name = "AbortError";
          reject(err);
        });
      });
    }) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await fetchMarkdown("http://h:8787/daily/2026-12-17.md", { fetchImpl, timeoutMs: 20 });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    const apiErr = caught as ApiError;
    expect(apiErr.kind).toBe("timeout");
    expect(apiErrorMessage(apiErr)).toContain("请求超时");
  });

  test("external abort becomes ApiError(kind=aborted)", async () => {
    const fetchImpl: typeof fetch = (async () => {
      const err = new Error("aborted");
      err.name = "AbortError";
      throw err;
    }) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await fetchMarkdown("http://h:8787/daily/2026-12-17.md", { fetchImpl, timeoutMs: 1000 });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).kind).toBe("aborted");
  });

  test("invalid day fails before any fetch happens", async () => {
    let called = false;
    const fetchImpl: typeof fetch = (async () => {
      called = true;
      return new Response("", { status: 200 });
    }) as unknown as typeof fetch;

    let caught: unknown;
    try {
      await fetchDaily("http://h:8787", "invalid", { fetchImpl });
    } catch (err) {
      caught = err;
    }
    expect(called).toBe(false);
    expect(caught).toBeInstanceOf(RangeError);
    expect(apiErrorMessage(caught)).toContain("Invalid date");
  });
});

describe("attachment file URL building", () => {
  test("builds /files/<encoded id> without token", () => {
    expect(buildFileUrl("http://h:8787/", "att-1")).toBe("http://h:8787/files/att-1");
    expect(buildFileUrl("http://h:8787", "a/b c?d")).toBe(
      "http://h:8787/files/a%2Fb%20c%3Fd"
    );
  });

  test("appends encoded token when provided and trims it", () => {
    expect(buildFileUrl("http://h:8787", "id-1", "secret token&x=1")).toBe(
      "http://h:8787/files/id-1?token=secret%20token%26x%3D1"
    );
    expect(buildFileUrl("http://h:8787", "id-1", "   ")).toBe("http://h:8787/files/id-1");
    expect(buildFileUrl("http://h:8787", "id-1", "")).toBe("http://h:8787/files/id-1");
    expect(buildFileUrl("http://h:8787", "id-1", undefined)).toBe("http://h:8787/files/id-1");
  });

  test("adds download=1 with correct separator", () => {
    expect(buildFileUrl("http://h:8787", "id-1", undefined, { download: true })).toBe(
      "http://h:8787/files/id-1?download=1"
    );
    expect(buildFileUrl("http://h:8787", "id-1", "tok", { download: true })).toBe(
      "http://h:8787/files/id-1?token=tok&download=1"
    );
    expect(buildFileUrl("http://h:8787", "id-1", "tok", { download: false })).toBe(
      "http://h:8787/files/id-1?token=tok"
    );
  });

  test("does not log the token", () => {
    const calls: unknown[][] = [];
    const originalLog = console.log;
    const originalWarn = console.warn;
    console.log = (...args: unknown[]) => calls.push(args);
    console.warn = (...args: unknown[]) => calls.push(args);
    try {
      buildFileUrl("http://h:8787", "id-1", "super-secret-token");
    } finally {
      console.log = originalLog;
      console.warn = originalWarn;
    }
    expect(calls).toEqual([]);
  });
});
