/**
 * Helpers for deriving search queries and dates from Blinko note objects.
 */

import { parseLocalDateValue } from "./api";

export interface NoteLike {
  title?: string | null;
  content?: string | null;
  createdAt?: unknown;
  updatedAt?: unknown;
}

function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/**
 * Derive a search query from a note:
 * - Prefer `title` when non-empty.
 * - Otherwise use the first 30 characters (Unicode code points) of `content`.
 */
export function extractNoteQuery(note: NoteLike | null | undefined, maxContentChars = 30): string {
  if (!note || typeof note !== "object") return "";
  if (typeof note.title === "string") {
    const title = collapseWhitespace(note.title);
    if (title) return title;
  }
  if (typeof note.content === "string") {
    const content = collapseWhitespace(note.content);
    if (content) return Array.from(content).slice(0, maxContentChars).join("");
  }
  return "";
}

/**
 * Local YYYY-MM-DD date for a note (uses createdAt, then updatedAt), else today.
 */
export function noteDate(note: NoteLike | null | undefined, now: Date = new Date()): string {
  if (!note || typeof note !== "object") return parseLocalDateValue(undefined, now);
  if (note.createdAt !== undefined && note.createdAt !== null) {
    const value = parseLocalDateValue(note.createdAt, now);
    // If createdAt was unparseable we'd have received `now`; check by parsing again.
    if (isValidNoteTimestamp(note.createdAt)) return value;
  }
  if (note.updatedAt !== undefined && note.updatedAt !== null && isValidNoteTimestamp(note.updatedAt)) {
    return parseLocalDateValue(note.updatedAt, now);
  }
  return parseLocalDateValue(undefined, now);
}

function isValidNoteTimestamp(value: unknown): boolean {
  if (value instanceof Date) return !Number.isNaN(value.getTime());
  if (typeof value === "number") return Number.isFinite(value) && !Number.isNaN(new Date(value).getTime());
  if (typeof value === "string" && value.trim()) return !Number.isNaN(new Date(value).getTime());
  return false;
}
