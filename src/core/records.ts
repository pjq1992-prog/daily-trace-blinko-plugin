/**
 * Structured `/records.json` response types and pure view-model helpers.
 *
 * Kept free of DOM/Preact dependencies so every rendering rule (keyword
 * highlighting, matched-only filtering, hidden counts, labels) can be tested
 * offline.
 */

import { escapeHtml } from "./markdown";

export interface RecordHighlight {
  field: string;
  label: string;
  text: string;
  excerpt: string;
  filename?: string;
}

export interface RecordEntity {
  field: string;
  value: string;
}

export interface RecordAttachment {
  filename: string;
  path: string;
  id?: string;
  mime?: string;
  kind?: string;
  matched?: boolean;
}

export interface RecordItem {
  id: string;
  day: string;
  createdAt: string;
  kind: string;
  status: string;
  title: string;
  highlights: RecordHighlight[];
  entities: RecordEntity[];
  attachments: RecordAttachment[];
  allAttachments: RecordAttachment[];
  allAttachmentsComplete: boolean;
  entityTotal: number;
  attachmentTotal: number;
}

export interface RecordSearchQueryInfo {
  q: string | null;
  semantic: string | null;
  day: string | null;
  limit: number | null;
}

export interface RecordSearchResponse {
  ok: boolean;
  query: RecordSearchQueryInfo;
  querySummary: string;
  total: number;
  returned: number;
  records: RecordItem[];
}

const HIGHLIGHT_LABELS: Record<string, string> = {
  title: "标题",
  summary: "摘要",
  raw_note: "正文",
  attachment_ocr: "附件文字",
  attachment_caption: "附件描述",
};

const ENTITY_FIELD_LABELS: Record<string, string> = {
  who: "人物",
  org: "机构",
  project: "项目",
  place: "地点",
  amount: "金额",
  date: "日期",
  status: "状态",
  keyword: "关键词",
  type: "类型",
};

const KIND_LABELS: Record<string, string> = {
  pdf: "PDF",
  photo: "图片",
  voice: "语音",
  memo: "备忘",
  todo: "待办",
  other: "其他",
};

const STATUS_LABELS: Record<string, string> = {
  needs_review: "待确认",
  done: "",
};

function asString(value: unknown): string {
  return typeof value === "string" ? value : value === null || value === undefined ? "" : String(value);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asNumber(value: unknown, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.floor(num);
}

function normalizeHighlight(raw: unknown): RecordHighlight | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const text = asString(obj.text);
  const excerpt = asString(obj.excerpt);
  const body = excerpt || text;
  if (!body.trim()) return null;
  const field = asString(obj.field);
  const label = asString(obj.label) || HIGHLIGHT_LABELS[field] || field || "片段";
  const filename = asString(obj.filename);
  return {
    field,
    label,
    text,
    excerpt: body,
    ...(filename ? { filename } : {}),
  };
}

function normalizeEntity(raw: unknown): RecordEntity | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const field = asString(obj.field);
  const value = asString(obj.value).trim();
  if (!value) return null;
  return { field, value };
}

function normalizeAttachment(raw: unknown): RecordAttachment | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const filename = asString(obj.filename).trim();
  if (!filename) return null;
  const path = asString(obj.path);
  const id = asString(obj.id).trim();
  const mime = asString(obj.mime).trim();
  const kind = asString(obj.kind).trim();
  const matched = typeof obj.matched === "boolean" ? obj.matched : undefined;
  return {
    filename,
    path,
    ...(id ? { id } : {}),
    ...(mime ? { mime } : {}),
    ...(kind ? { kind } : {}),
    ...(matched !== undefined ? { matched } : {}),
  };
}

function attachmentIdentity(a: RecordAttachment): string {
  if (a.id) return `id:${a.id}`;
  return `file:${a.filename}|${a.path}`;
}

function sameAttachment(a: RecordAttachment, b: RecordAttachment): boolean {
  if (a.id && b.id && a.id === b.id) return true;
  if (a.filename !== b.filename) return false;
  if (!a.path || !b.path) return true;
  return a.path === b.path;
}

function normalizeRecord(raw: unknown): RecordItem | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const highlights = Array.isArray(obj.highlights)
    ? obj.highlights.map(normalizeHighlight).filter((h): h is RecordHighlight => h !== null).slice(0, 4)
    : [];
  const entities = Array.isArray(obj.entities)
    ? obj.entities.map(normalizeEntity).filter((e): e is RecordEntity => e !== null)
    : [];
  const attachments = Array.isArray(obj.attachments)
    ? obj.attachments.map(normalizeAttachment).filter((a): a is RecordAttachment => a !== null)
    : [];
  const allAttachmentsRaw = Array.isArray(obj.all_attachments)
    ? obj.all_attachments.map(normalizeAttachment).filter((a): a is RecordAttachment => a !== null)
    : null;
  const allAttachmentsComplete = allAttachmentsRaw !== null;
  const allAttachments: RecordAttachment[] =
    allAttachmentsRaw !== null
      ? allAttachmentsRaw
      : attachments.map((a) => ({ ...a, matched: a.matched ?? true }));
  return {
    id: asString(obj.id),
    day: asString(obj.day),
    createdAt: asString(obj.created_at) || asString(obj.createdAt),
    kind: asString(obj.kind),
    status: asString(obj.status),
    title: asString(obj.title),
    highlights,
    entities,
    attachments,
    allAttachments,
    allAttachmentsComplete,
    entityTotal: asNumber(obj.entity_total, entities.length),
    attachmentTotal: asNumber(obj.attachment_total, attachments.length),
  };
}

/**
 * Normalize a `/records.json` payload into a tolerant, fully-typed shape.
 * Missing/null fields fall back to empty values.
 */
export function normalizeRecordsResponse(raw: unknown): RecordSearchResponse {
  const obj = asRecord(raw) ?? {};
  const records = Array.isArray(obj.records)
    ? obj.records.map(normalizeRecord).filter((r): r is RecordItem => r !== null)
    : [];
  const queryObj = asRecord(obj.query) ?? {};
  const query: RecordSearchQueryInfo = {
    q: typeof queryObj.q === "string" ? queryObj.q : null,
    semantic: typeof queryObj.semantic === "string" ? queryObj.semantic : null,
    day: typeof queryObj.day === "string" ? queryObj.day : null,
    limit: typeof queryObj.limit === "number" && Number.isFinite(queryObj.limit) ? queryObj.limit : null,
  };
  return {
    ok: obj.ok !== false,
    query,
    querySummary: asString(obj.query_summary),
    total: asNumber(obj.total, records.length),
    returned: asNumber(obj.returned, records.length),
    records,
  };
}

/**
 * Split a query into keywords on whitespace, case-insensitively deduplicated.
 */
export function splitKeywords(query: unknown): string[] {
  const text = asString(query);
  const seen = new Set<string>();
  const out: string[] = [];
  for (const token of text.split(/\s+/)) {
    const keyword = token.trim();
    if (!keyword) continue;
    const key = keyword.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(keyword);
  }
  return out;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Escape the source text and wrap case-insensitive keyword occurrences in
 * `<mark>`. HTML in the source is escaped before tags are emitted, so input
 * can never inject markup.
 */
export function highlightTextHtml(text: unknown, query: unknown): string {
  const source = asString(text);
  const keywords = splitKeywords(query);
  if (!source) return "";
  if (keywords.length === 0) return escapeHtml(source);

  const sorted = [...keywords].sort((a, b) => b.length - a.length);
  const pattern = sorted.map(escapeRegExp).join("|");
  let regex: RegExp;
  try {
    regex = new RegExp(pattern, "gi");
  } catch {
    return escapeHtml(source);
  }

  let out = "";
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    if (match[0].length === 0) {
      regex.lastIndex += 1;
      continue;
    }
    if (match.index > lastIndex) {
      out += escapeHtml(source.slice(lastIndex, match.index));
    }
    out += `<mark class="dt-mark">${escapeHtml(match[0])}</mark>`;
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < source.length) {
    out += escapeHtml(source.slice(lastIndex));
  }
  return out;
}

export function highlightLabel(field: string, fallback?: string): string {
  return HIGHLIGHT_LABELS[field] || fallback || field || "片段";
}

export function entityFieldLabel(field: string): string {
  return ENTITY_FIELD_LABELS[field] || field || "标签";
}

export function kindLabel(kind: string): string {
  return KIND_LABELS[kind.toLowerCase()] || "其他";
}

export function statusLabel(status: string): string | null {
  const key = status.toLowerCase();
  if (key in STATUS_LABELS) {
    const label = STATUS_LABELS[key];
    return label || null;
  }
  return status || null;
}

const EXCLUDED_IMAGE_MIMES = new Set([
  "image/heic",
  "image/heif",
  "image/heic-sequence",
  "image/heif-sequence",
  "image/tiff",
  "image/tif",
  "image/x-adobe-dng",
]);

const PREVIEW_IMAGE_EXTENSIONS = new Set(["png", "jpg", "jpeg", "gif", "webp", "bmp", "avif"]);

/**
 * Whether an attachment can be previewed inline in an <img> lightbox.
 * HEIC/HEIF/TIFF are excluded because mainstream browsers cannot decode them.
 */
export function isImageAttachment(
  attachment: { mime?: string; filename?: string } | null | undefined
): boolean {
  if (!attachment) return false;
  const rawMime = typeof attachment.mime === "string" ? attachment.mime : "";
  const mime = rawMime.split(";")[0].trim().toLowerCase();
  if (mime.startsWith("image/") && !EXCLUDED_IMAGE_MIMES.has(mime)) {
    return true;
  }
  const filename = typeof attachment.filename === "string" ? attachment.filename.trim() : "";
  const dot = filename.lastIndexOf(".");
  if (dot < 0 || dot === filename.length - 1) return false;
  const ext = filename.slice(dot + 1).toLowerCase();
  return PREVIEW_IMAGE_EXTENSIONS.has(ext);
}

/**
 * Find the record attachment matching a highlight's filename (exact match
 * first, then case-insensitive fallback).
 */
export function findAttachmentByName<T extends { filename: string }>(
  attachments: T[],
  filename: string | null | undefined
): T | null {
  const target = typeof filename === "string" ? filename.trim() : "";
  if (!target || !Array.isArray(attachments)) return null;
  const exact = attachments.find((a) => a && a.filename === target);
  if (exact) return exact;
  const lower = target.toLowerCase();
  return attachments.find((a) => a && a.filename.trim().toLowerCase() === lower) ?? null;
}

export interface CardHighlight {
  key: string;
  field: string;
  label: string;
  excerpt: string;
  filename?: string;
}

export interface CardEntity {
  key: string;
  field: string;
  label: string;
  value: string;
}

export interface CardAttachment {
  key: string;
  filename: string;
  path: string;
  id?: string;
  mime?: string;
  kind?: string;
  matched: boolean;
  previewable: boolean;
}

export interface RecordCardModel {
  id: string;
  title: string;
  day: string;
  kind: string;
  kindLabel: string;
  status: string;
  statusLabel: string | null;
  statusTone: "warning" | "normal";
  highlights: CardHighlight[];
  entities: CardEntity[];
  hiddenEntityCount: number;
  attachments: CardAttachment[];
  allAttachments: CardAttachment[];
  showAllAttachments: boolean;
  hiddenAttachmentCount: number;
}

/**
 * Build the card view model. Only backend-provided matched highlights,
 * entities and attachments are included; full record fields are never added.
 */
export function buildRecordCard(record: RecordItem, index = 0): RecordCardModel {
  const day = record.day || (record.createdAt ? record.createdAt.slice(0, 10) : "");
  const status = record.status.toLowerCase();
  return {
    id: record.id || `record-${index}`,
    title: record.title.trim() || "未命名记录",
    day,
    kind: record.kind,
    kindLabel: kindLabel(record.kind),
    status: record.status,
    statusLabel: statusLabel(record.status),
    statusTone: status === "needs_review" ? "warning" : "normal",
    highlights: record.highlights.slice(0, 4).map((h, i) => ({
      key: `${h.field || h.label}-${i}`,
      field: h.field,
      label: highlightLabel(h.field, h.label),
      excerpt: h.excerpt || h.text,
      ...(h.filename ? { filename: h.filename } : {}),
    })),
    entities: record.entities.map((e, i) => ({
      key: `${e.field}-${e.value}-${i}`,
      field: e.field,
      label: entityFieldLabel(e.field),
      value: e.value,
    })),
    hiddenEntityCount: Math.max(0, record.entityTotal - record.entities.length),
    attachments: record.attachments.map((a, i) => ({
      key: `${a.filename}-${i}`,
      filename: a.filename,
      path: a.path,
      ...(a.id ? { id: a.id } : {}),
      ...(a.mime ? { mime: a.mime } : {}),
      ...(a.kind ? { kind: a.kind } : {}),
      matched: true,
      previewable: isImageAttachment(a),
    })),
    allAttachments: record.allAttachments.map((a, i) => ({
      key: `${attachmentIdentity(a)}-${i}`,
      filename: a.filename,
      path: a.path,
      ...(a.id ? { id: a.id } : {}),
      ...(a.mime ? { mime: a.mime } : {}),
      ...(a.kind ? { kind: a.kind } : {}),
      matched:
        typeof a.matched === "boolean"
          ? a.matched
          : record.attachments.some((m) => sameAttachment(a, m)),
      previewable: isImageAttachment(a),
    })),
    showAllAttachments:
      record.allAttachmentsComplete &&
      record.allAttachments.length > 0 &&
      (record.attachmentTotal > record.attachments.length ||
        record.allAttachments.some(
          (a) => !record.attachments.some((m) => sameAttachment(a, m))
        )),
    hiddenAttachmentCount: Math.max(0, record.attachmentTotal - record.attachments.length),
  };
}

export interface ResultFilterChip {
  key: "q" | "day";
  label: string;
  value: string;
  text: string;
}

export interface ResultSummary {
  text: string;
  total: number;
  returned: number;
  filters: ResultFilterChip[];
  matchHint: string | null;
}

export function buildResultSummary(
  result: RecordSearchResponse,
  params: { q?: string | null; day?: string | null } = {}
): ResultSummary {
  const q = (params.q ?? result.query.q ?? "").trim();
  const day = (params.day ?? result.query.day ?? "").trim();
  const total = result.total;
  const returned = result.returned;
  const base = `找到 ${total} 条相关记录`;
  const text = returned < total ? `${base}（显示前 ${returned} 条）` : base;
  const filters: ResultFilterChip[] = [];
  if (q) {
    filters.push({ key: "q", label: "关键词", value: q, text: `关键词：${q}` });
  }
  if (day) {
    filters.push({ key: "day", label: "日期", value: day, text: `日期：${day}` });
  }
  return {
    text,
    total,
    returned,
    filters,
    matchHint: q ? "仅显示与关键词关联的内容" : null,
  };
}

export interface EmptyStateText {
  title: string;
  hint: string;
}

export function buildEmptyState(
  params: { q?: string | null; day?: string | null } = {}
): EmptyStateText {
  const q = (params.q ?? "").trim();
  const day = (params.day ?? "").trim();
  const title = q
    ? `没有找到与「${q}」相关的记录`
    : day
      ? `没有找到 ${day} 的记录`
      : "没有找到相关记录";
  const suggestions: string[] = [];
  if (q) suggestions.push("换个更短或更常见的关键词");
  if (day) suggestions.push("去掉日期过滤试试");
  if (suggestions.length === 0) suggestions.push("换个关键词再搜索");
  return { title, hint: `建议：${suggestions.join("，或")}。` };
}
