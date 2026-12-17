/**
 * Safe Markdown rendering for the API response.
 *
 * Strategy: escape ALL HTML-sensitive characters in the source first, then
 * apply a small whitelist of Markdown transformations on the escaped text.
 * No user-supplied HTML can survive, and links are intentionally not turned
 * into anchors (so `javascript:` URLs can never be emitted).
 */

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(input: unknown): string {
  const text = input === null || input === undefined ? "" : String(input);
  return text.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

function renderInline(escaped: string): string {
  const parts = escaped.split("`");
  return parts
    .map((part, index) => {
      if (index % 2 === 1) {
        return `<code class="dt-inline-code">${part}</code>`;
      }
      return part.replace(/\*\*([^*]+)\*\*/g, '<strong class="dt-strong">$1</strong>');
    })
    .join("");
}

/**
 * Convert Markdown to a safe HTML subset. The returned HTML only contains
 * fixed tags/classes generated below; original content is HTML-escaped.
 */
export function markdownToSafeHtml(markdown: unknown): string {
  const source = markdown === null || markdown === undefined ? "" : String(markdown);
  const lines = source.replace(/\r\n?/g, "\n").split("\n");

  const out: string[] = [];
  let paragraph: string[] = [];
  let quote: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let inCode = false;
  let codeLines: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    out.push(`<p class="dt-p">${paragraph.map(renderInline).join("<br/>")}</p>`);
    paragraph = [];
  };

  const closeList = () => {
    if (!listType) return;
    out.push(`</${listType}>`);
    listType = null;
  };

  const flushQuote = () => {
    if (quote.length === 0) return;
    const inner = quote
      .map((line) => `<p class="dt-p">${renderInline(line)}</p>`)
      .join("");
    out.push(`<blockquote class="dt-quote">${inner}</blockquote>`);
    quote = [];
  };

  const flushBlocks = () => {
    flushParagraph();
    closeList();
    flushQuote();
  };

  for (const rawLine of lines) {
    const trimmedRaw = rawLine.trim();

    if (trimmedRaw.startsWith("```")) {
      flushBlocks();
      if (!inCode) {
        inCode = true;
        codeLines = [];
      } else {
        out.push(`<pre class="dt-pre"><code class="dt-code">${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        inCode = false;
        codeLines = [];
      }
      continue;
    }

    if (inCode) {
      codeLines.push(rawLine);
      continue;
    }

    const escaped = escapeHtml(rawLine);
    const trimmedEscaped = escaped.trim();

    if (!trimmedEscaped) {
      flushBlocks();
      continue;
    }

    if (/^([-*_])(?:\s*\1){2,}$/.test(trimmedRaw)) {
      flushBlocks();
      out.push('<hr class="dt-hr"/>');
      continue;
    }

    const heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(trimmedEscaped);
    if (heading) {
      flushBlocks();
      const level = heading[1].length;
      out.push(`<h${level} class="dt-heading dt-h${level}">${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    const quoteMatch = /^&gt;\s?(.*)$/.exec(trimmedEscaped);
    if (quoteMatch) {
      flushParagraph();
      closeList();
      quote.push(quoteMatch[1]);
      continue;
    }

    const unordered = /^\s*[-*+]\s+(.*)$/.exec(escaped);
    if (unordered) {
      flushParagraph();
      flushQuote();
      if (listType !== "ul") {
        closeList();
        listType = "ul";
        out.push('<ul class="dt-list">');
      }
      out.push(`<li class="dt-li">${renderInline(unordered[1])}</li>`);
      continue;
    }

    const ordered = /^\s*\d+[.)]\s+(.*)$/.exec(escaped);
    if (ordered) {
      flushParagraph();
      flushQuote();
      if (listType !== "ol") {
        closeList();
        listType = "ol";
        out.push('<ol class="dt-list">');
      }
      out.push(`<li class="dt-li">${renderInline(ordered[1])}</li>`);
      continue;
    }

    if (listType) closeList();
    flushQuote();
    paragraph.push(trimmedEscaped);
  }

  if (inCode) {
    out.push(`<pre class="dt-pre"><code class="dt-code">${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  flushBlocks();

  return out.join("");
}
