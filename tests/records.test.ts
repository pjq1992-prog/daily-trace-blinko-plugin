import { describe, expect, test } from "bun:test";
import {
  buildEmptyState,
  buildRecordCard,
  buildResultSummary,
  entityFieldLabel,
  highlightLabel,
  highlightTextHtml,
  kindLabel,
  normalizeRecordsResponse,
  splitKeywords,
  statusLabel,
} from "../src/core/records";

function makeResponseRecord(overrides: Record<string, unknown> = {}) {
  return {
    id: "rec-1",
    day: "2026-12-17",
    created_at: "2026-12-17T12:05:42+08:00",
    kind: "pdf",
    status: "done",
    title: "翁奇村调研报告",
    highlights: [
      { field: "title", label: "标题", text: "翁奇村调研报告", excerpt: "翁奇村调研报告" },
      { field: "summary", label: "摘要", text: "x", excerpt: "…在翁奇村走访…" },
      { field: "attachment_ocr", label: "附件文字", text: "y", excerpt: "翁奇村照片", filename: "a.jpg" },
      { field: "raw_note", label: "正文", text: "z", excerpt: "正文提到翁奇村" },
      { field: "summary", label: "摘要", text: "extra", excerpt: "第五条应被截断" },
    ],
    entities: [{ field: "place", value: "翁奇村" }],
    attachments: [{ filename: "a.jpg", path: "raw/a.jpg", matched: true }],
    entity_total: 17,
    attachment_total: 5,
    ...overrides,
  };
}

describe("normalizeRecordsResponse", () => {
  test("normalizes a full contract payload", () => {
    const payload = {
      ok: true,
      query: { q: "翁奇村", semantic: null, day: null, limit: 20 },
      query_summary: "关键词=翁奇村",
      total: 1,
      returned: 1,
      records: [makeResponseRecord()],
    };
    const result = normalizeRecordsResponse(payload);
    expect(result.ok).toBe(true);
    expect(result.total).toBe(1);
    expect(result.returned).toBe(1);
    expect(result.query.q).toBe("翁奇村");
    expect(result.query.day).toBeNull();
    expect(result.querySummary).toBe("关键词=翁奇村");
    expect(result.records[0].highlights.length).toBe(4);
    expect(result.records[0].entityTotal).toBe(17);
    expect(result.records[0].attachmentTotal).toBe(5);
  });

  test("tolerates missing or null fields in old records", () => {
    const result = normalizeRecordsResponse({
      ok: true,
      total: 1,
      returned: 1,
      records: [
        {
          id: "old",
          day: null,
          title: null,
          kind: null,
          status: null,
          highlights: null,
          entities: null,
          attachments: null,
          entity_total: null,
          attachment_total: null,
        },
      ],
    });
    const record = result.records[0];
    expect(record.title).toBe("");
    expect(record.highlights).toEqual([]);
    expect(record.entities).toEqual([]);
    expect(record.attachments).toEqual([]);
    expect(record.entityTotal).toBe(0);
    expect(record.attachmentTotal).toBe(0);

    const card = buildRecordCard(record);
    expect(card.title).toBe("未命名记录");
    expect(card.day).toBe("");
    expect(card.kindLabel).toBe("其他");
    expect(card.statusLabel).toBeNull();
    expect(card.highlights).toEqual([]);
    expect(card.entities).toEqual([]);
    expect(card.attachments).toEqual([]);
  });

  test("handles empty and malformed payloads", () => {
    const empty = normalizeRecordsResponse({ ok: true, total: 0, returned: 0, records: [] });
    expect(empty.total).toBe(0);
    expect(empty.records).toEqual([]);
    const malformed = normalizeRecordsResponse({ records: [null, "bad", { id: "ok" }] });
    expect(malformed.records.length).toBe(1);
    expect(malformed.total).toBe(1);
    expect(malformed.returned).toBe(1);
    expect(normalizeRecordsResponse(null).records).toEqual([]);
  });

  test("drops highlights without excerpt or text and falls back unknown fields", () => {
    const result = normalizeRecordsResponse({
      ok: true,
      records: [
        {
          highlights: [
            { field: "unknown", excerpt: "有意义片段" },
            { field: "summary", excerpt: "", text: "" },
            { field: "summary", text: "仅 text 也可用" },
          ],
        },
      ],
    });
    expect(result.records[0].highlights.length).toBe(2);
    expect(result.records[0].highlights[0].label).toBe("unknown");
    expect(result.records[0].highlights[1].excerpt).toBe("仅 text 也可用");
  });
});

describe("keyword splitting and highlighting", () => {
  test("splits on whitespace, deduplicates case-insensitively, drops empties", () => {
    expect(splitKeywords(" 发票  合同\tInvoice invoice \n")).toEqual(["发票", "合同", "Invoice"]);
    expect(splitKeywords("")).toEqual([]);
    expect(splitKeywords(null)).toEqual([]);
  });

  test("wraps all keywords case-insensitively in <mark>", () => {
    const html = highlightTextHtml("项目 Project 发票与发票，还有 project", "发票 project");
    expect(html).toContain('<mark class="dt-mark">Project</mark>');
    expect(html).toContain('<mark class="dt-mark">发票</mark>');
    expect(html.toLowerCase()).toContain('<mark class="dt-mark">project</mark>');
    expect(html.match(/<mark/g)?.length).toBe(4);
  });

  test("prefers longer keyword matches and handles regex special characters", () => {
    const html = highlightTextHtml("a+b (x) 翁奇村", "翁奇 a+b (x)");
    expect(html).toContain('<mark class="dt-mark">a+b</mark>');
    expect(html).toContain('<mark class="dt-mark">(x)</mark>');
    expect(html).toContain('<mark class="dt-mark">翁奇</mark>');
  });

  test("escapes HTML in text and keywords before emitting mark tags", () => {
    const html = highlightTextHtml(
      `<img src=x onerror="alert(1)"> 翁奇村 & <b>bold</b>`,
      "翁奇村 <b>"
    );
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
    expect(html).toContain("&amp;");
    // The keyword "<b>" matches raw text and must be escaped inside a real mark.
    const realMarks = html.match(/<mark class="dt-mark">[^<]*<\/mark>/g) ?? [];
    expect(realMarks).toContain('<mark class="dt-mark">翁奇村</mark>');
    expect(realMarks).toContain('<mark class="dt-mark">&lt;b&gt;</mark>');
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<b>");
    expect(html).not.toContain("<script");
  });

  test("injects no markup from malicious keyword input", () => {
    const html = highlightTextHtml(`<script>alert(1)</script>`, `<script>`);
    expect(html).not.toContain("<script");
    const tags = html.match(/<\/?[a-zA-Z0-9]+/g) ?? [];
    for (const tag of tags) {
      expect(["<mark", "</mark"]).toContain(tag.toLowerCase());
    }
    expect(html).toContain("&lt;script&gt;");
  });

  test("browse mode without keywords only escapes and adds no mark", () => {
    const html = highlightTextHtml("摘要预览 <b>不加粗</b>", "");
    expect(html).toBe("摘要预览 &lt;b&gt;不加粗&lt;/b&gt;");
    expect(html).not.toContain("<mark");
  });

  test("handles null/undefined text", () => {
    expect(highlightTextHtml(null, "x")).toBe("");
    expect(highlightTextHtml(undefined, "x")).toBe("");
  });
});

describe("labels", () => {
  test("maps highlight fields to Chinese labels", () => {
    expect(highlightLabel("title")).toBe("标题");
    expect(highlightLabel("summary")).toBe("摘要");
    expect(highlightLabel("raw_note")).toBe("正文");
    expect(highlightLabel("attachment_ocr")).toBe("附件文字");
    expect(highlightLabel("attachment_caption")).toBe("附件描述");
    expect(highlightLabel("other", "自定义")).toBe("自定义");
  });

  test("maps entity fields to Chinese labels", () => {
    expect(entityFieldLabel("who")).toBe("人物");
    expect(entityFieldLabel("org")).toBe("机构");
    expect(entityFieldLabel("project")).toBe("项目");
    expect(entityFieldLabel("place")).toBe("地点");
    expect(entityFieldLabel("amount")).toBe("金额");
    expect(entityFieldLabel("date")).toBe("日期");
    expect(entityFieldLabel("status")).toBe("状态");
    expect(entityFieldLabel("keyword")).toBe("关键词");
    expect(entityFieldLabel("type")).toBe("类型");
    expect(entityFieldLabel("misc")).toBe("misc");
  });

  test("maps record kinds and statuses", () => {
    expect(kindLabel("pdf")).toBe("PDF");
    expect(kindLabel("photo")).toBe("图片");
    expect(kindLabel("voice")).toBe("语音");
    expect(kindLabel("memo")).toBe("备忘");
    expect(kindLabel("todo")).toBe("待办");
    expect(kindLabel("other")).toBe("其他");
    expect(kindLabel("weird")).toBe("其他");
    expect(statusLabel("needs_review")).toBe("待确认");
    expect(statusLabel("done")).toBeNull();
    expect(statusLabel("")).toBeNull();
  });
});

describe("record card filtering", () => {
  test("only includes backend-provided matched highlights, entities and attachments", () => {
    const normalized = normalizeRecordsResponse({
      ok: true,
      records: [makeResponseRecord()],
    });
    const card = buildRecordCard(normalized.records[0]);
    expect(card.title).toBe("翁奇村调研报告");
    expect(card.day).toBe("2026-12-17");
    expect(card.kindLabel).toBe("PDF");
    expect(card.statusLabel).toBeNull();
    expect(card.highlights.length).toBe(4);
    expect(card.highlights[2].filename).toBe("a.jpg");
    expect(card.entities).toEqual([
      { key: "place-翁奇村-0", field: "place", label: "地点", value: "翁奇村" },
    ]);
    expect(card.hiddenEntityCount).toBe(16);
    expect(card.attachments.length).toBe(1);
    expect(card.attachments[0].filename).toBe("a.jpg");
    expect(card.hiddenAttachmentCount).toBe(4);
    // Full record body fields are never part of the card model.
    expect("raw_note" in card).toBe(false);
    expect("summary" in card).toBe(false);
  });

  test("marks needs_review as warning and falls back title/day", () => {
    const normalized = normalizeRecordsResponse({
      ok: true,
      records: [
        {
          id: "r2",
          created_at: "2026-12-16T09:00:00+08:00",
          kind: "voice",
          status: "needs_review",
          title: "   ",
          entity_total: 3,
          entities: [],
          attachment_total: 2,
          attachments: [],
        },
      ],
    });
    const card = buildRecordCard(normalized.records[0]);
    expect(card.title).toBe("未命名记录");
    expect(card.day).toBe("2026-12-16");
    expect(card.kindLabel).toBe("语音");
    expect(card.statusLabel).toBe("待确认");
    expect(card.statusTone).toBe("warning");
    expect(card.hiddenEntityCount).toBe(3);
    expect(card.hiddenAttachmentCount).toBe(2);
  });
});

describe("result summary and empty state", () => {
  test("formats total and returned counts", () => {
    const result = normalizeRecordsResponse({ ok: true, total: 1, returned: 1, records: [makeResponseRecord()] });
    const summary = buildResultSummary(result, { q: "翁奇村", day: "2026-12-17" });
    expect(summary.text).toBe("找到 1 条相关记录");
    expect(summary.filters.map((f) => f.text)).toEqual(["关键词：翁奇村", "日期：2026-12-17"]);
    expect(summary.matchHint).toBe("仅显示与关键词关联的内容");

    const truncated = normalizeRecordsResponse({ ok: true, total: 50, returned: 20, records: [] });
    expect(buildResultSummary(truncated, { q: "x" }).text).toBe("找到 50 条相关记录（显示前 20 条）");
  });

  test("browse mode omits keyword filter and match hint", () => {
    const result = normalizeRecordsResponse({ ok: true, total: 3, returned: 3, records: [] });
    const summary = buildResultSummary(result, { q: "", day: "2026-12-17" });
    expect(summary.filters.map((f) => f.text)).toEqual(["日期：2026-12-17"]);
    expect(summary.matchHint).toBeNull();
  });

  test("empty state suggests next steps", () => {
    expect(buildEmptyState({ q: "不存在", day: "2026-12-17" })).toEqual({
      title: "没有找到与「不存在」相关的记录",
      hint: "建议：换个更短或更常见的关键词，或去掉日期过滤试试。",
    });
    expect(buildEmptyState({ q: "不存在", day: "" })).toEqual({
      title: "没有找到与「不存在」相关的记录",
      hint: "建议：换个更短或更常见的关键词。",
    });
    expect(buildEmptyState({ day: "2026-12-17" }).title).toBe("没有找到 2026-12-17 的记录");
  });
});
