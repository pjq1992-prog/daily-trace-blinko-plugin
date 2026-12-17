import { describe, expect, test } from "bun:test";
import { extractNoteQuery, noteDate } from "../src/core/note";

describe("extractNoteQuery", () => {
  test("prefers title when present", () => {
    expect(extractNoteQuery({ title: "周会纪要", content: "正文内容很长" })).toBe("周会纪要");
  });

  test("trims and collapses whitespace in title", () => {
    expect(extractNoteQuery({ title: "  每日   留痕  ", content: "x" })).toBe("每日 留痕");
  });

  test("uses first 30 characters of content when title is empty or missing", () => {
    const content = "一".repeat(40);
    const query = extractNoteQuery({ title: "   ", content });
    expect(query).toBe("一".repeat(30));
    expect(Array.from(query).length).toBe(30);
  });

  test("counts Unicode code points and collapses content whitespace", () => {
    const content = `  第一行\n\n第二行\t第三行 ${"😀".repeat(40)}`;
    const query = extractNoteQuery({ content });
    expect(query.startsWith("第一行 第二行 第三行 ")).toBe(true);
    expect(Array.from(query).length).toBe(30);
  });

  test("returns empty string for empty/null notes", () => {
    expect(extractNoteQuery(null)).toBe("");
    expect(extractNoteQuery(undefined)).toBe("");
    expect(extractNoteQuery({})).toBe("");
    expect(extractNoteQuery({ title: "", content: "   " })).toBe("");
  });
});

describe("noteDate", () => {
  const now = new Date(2026, 11, 17, 15, 0, 0);

  test("uses local date of createdAt Date", () => {
    expect(noteDate({ createdAt: new Date(2026, 11, 10, 0, 1, 0) }, now)).toBe("2026-12-10");
  });

  test("parses createdAt string and falls back to updatedAt", () => {
    expect(noteDate({ createdAt: new Date(2026, 6, 4, 9, 0, 0).toISOString() }, now)).toBe("2026-07-04");
    expect(noteDate({ createdAt: "invalid", updatedAt: new Date(2026, 2, 3, 10, 0, 0) }, now)).toBe("2026-03-03");
  });

  test("falls back to today when note has no usable date", () => {
    expect(noteDate({}, now)).toBe("2026-12-17");
    expect(noteDate(null, now)).toBe("2026-12-17");
  });
});
