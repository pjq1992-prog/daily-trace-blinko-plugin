import { describe, expect, test } from "bun:test";
import { escapeHtml, markdownToSafeHtml } from "../src/core/markdown";

const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "code",
  "pre",
  "blockquote",
  "ul",
  "ol",
  "li",
  "hr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
]);

function extractTags(html: string): string[] {
  const tags: string[] = [];
  const re = /<\/?([a-zA-Z0-9]+)(?:\s[^>]*)?\/?>/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    tags.push(match[1].toLowerCase());
  }
  return tags;
}

describe("escapeHtml", () => {
  test("escapes all HTML-sensitive characters", () => {
    expect(escapeHtml(`<a href="x" title='y'>&</a>`)).toBe(
      "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;"
    );
  });

  test("handles nullish input", () => {
    expect(escapeHtml(null)).toBe("");
    expect(escapeHtml(undefined)).toBe("");
  });
});

describe("markdownToSafeHtml security", () => {
  test("neutralizes raw script tags", () => {
    const html = markdownToSafeHtml('<script>alert("xss")</script>');
    expect(html.toLowerCase()).not.toContain("<script");
    expect(html).not.toContain("</script");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("&quot;xss&quot;");
  });

  test("neutralizes img/onerror payloads and inline event attributes", () => {
    const html = markdownToSafeHtml('<img src=x onerror="alert(1)">');
    expect(html.toLowerCase()).not.toContain("<img");
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
    const tags = extractTags(html);
    for (const tag of tags) expect(ALLOWED_TAGS.has(tag)).toBe(true);
  });

  test("escapes HTML inside bold, headings, lists and code fences", () => {
    const input = [
      "# <svg onload=alert(1)>",
      "",
      "**<iframe src=javascript:alert(1)>**",
      "",
      "- <b>item</b>",
      "",
      "```html",
      "<script>alert(2)</script>",
      "```",
    ].join("\n");
    const html = markdownToSafeHtml(input);
    expect(html).not.toContain("<svg");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("<b>");
    expect(html).not.toContain("<script");
    expect(html).toContain("<strong class=\"dt-strong\">&lt;iframe src=javascript:alert(1)&gt;</strong>");
    expect(html).toContain("&lt;script&gt;alert(2)&lt;/script&gt;");
    expect(html).toContain("&lt;b&gt;item&lt;/b&gt;");
    const tags = extractTags(html);
    for (const tag of tags) expect(ALLOWED_TAGS.has(tag)).toBe(true);
  });

  test("does not generate links, so javascript: URLs never become href", () => {
    const html = markdownToSafeHtml("[click](javascript:alert(1))");
    expect(html).not.toContain("<a");
    expect(html).not.toContain("href");
    expect(html).toContain("[click](javascript:alert(1))");
  });

  test("renders standard markdown subsets", () => {
    const input = [
      "# 标题",
      "",
      "普通 **加粗** 与 `code`",
      "",
      "- 第一项",
      "- 第二项",
      "",
      "1. 有序一",
      "2. 有序二",
      "",
      "> 引用",
      "",
      "---",
    ].join("\n");
    const html = markdownToSafeHtml(input);
    expect(html).toContain('<h1 class="dt-heading dt-h1">标题</h1>');
    expect(html).toContain('<strong class="dt-strong">加粗</strong>');
    expect(html).toContain('<code class="dt-inline-code">code</code>');
    expect(html).toContain('<ul class="dt-list">');
    expect(html).toContain('<li class="dt-li">第一项</li>');
    expect(html).toContain('<ol class="dt-list">');
    expect(html).toContain('<blockquote class="dt-quote">');
    expect(html).toContain('<hr class="dt-hr"/>');
    const tags = extractTags(html);
    for (const tag of tags) expect(ALLOWED_TAGS.has(tag)).toBe(true);
  });

  test("handles Windows newlines, empty input and unclosed fences", () => {
    expect(markdownToSafeHtml("")).toBe("");
    expect(markdownToSafeHtml(null)).toBe("");
    const crlf = markdownToSafeHtml("# A\r\n\r\nB");
    expect(crlf).toContain(">A</h1>");
    expect(crlf).toContain(">B</p>");
    const unclosed = markdownToSafeHtml("```\n<b>x</b>");
    expect(unclosed).toBe('<pre class="dt-pre"><code class="dt-code">&lt;b&gt;x&lt;/b&gt;</code></pre>');
  });

  test("escapes quotes in inline code", () => {
    const html = markdownToSafeHtml("`<img src=\"x\" onerror='y'>`");
    expect(html).toBe('<p class="dt-p"><code class="dt-inline-code">&lt;img src=&quot;x&quot; onerror=&#39;y&#39;&gt;</code></p>');
  });
});
