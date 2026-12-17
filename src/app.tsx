import { useEffect, useRef, useState } from "preact/hooks";
import type { JSXInternal } from "preact/src/jsx";
import {
  apiErrorMessage,
  fetchDaily,
  formatLocalDate,
  isValidDateString,
  searchRecords,
} from "./core/api";
import { getCachedBaseUrl, loadApiBase } from "./core/config";
import { markdownToSafeHtml } from "./core/markdown";
import { PLUGIN_CSS } from "./styles";

export interface AppProps {
  initialQuery?: string;
  initialDay?: string;
  initialLimit?: string;
  initialMode?: "search" | "daily";
  autoSearch?: boolean;
  onClose?: () => void;
}

function parseLimit(raw: string): number | undefined | null {
  const value = raw.trim();
  if (!value) return undefined;
  if (!/^[1-9]\d*$/.test(value)) return null;
  const num = Number(value);
  if (!Number.isSafeInteger(num) || num <= 0) return null;
  return num;
}

export function App(props: AppProps): JSXInternal.Element {
  const [query, setQuery] = useState(props.initialQuery ?? "");
  const [day, setDay] = useState(props.initialDay ?? "");
  const [limit, setLimit] = useState(props.initialLimit ?? "20");
  const [baseUrl, setBaseUrl] = useState(getCachedBaseUrl());
  const [resultText, setResultText] = useState("");
  const [resultTitle, setResultTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const requestId = useRef(0);

  const beginRequest = (title: string): number => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setResultText("");
    setResultTitle(title);
    return id;
  };

  const doSearch = async (
    searchQuery: string,
    dayValue: string,
    limitValue: string,
    knownBase?: string
  ): Promise<void> => {
    const q = searchQuery.trim();
    const dayStr = dayValue.trim();
    const limitNum = parseLimit(limitValue);

    if (!q && !dayStr) {
      setError("请输入关键词，或选择要过滤的日期。");
      setHasSearched(false);
      return;
    }
    if (limitNum === null) {
      setError("Limit 需为大于 0 的整数（留空使用默认值 20）。");
      setHasSearched(false);
      return;
    }
    if (dayStr && !isValidDateString(dayStr)) {
      setError("日期格式应为 YYYY-MM-DD。");
      setHasSearched(false);
      return;
    }

    const labelParts = [`搜索：${q || "（全部）"}`];
    if (dayStr) labelParts.push(`日期 ${dayStr}`);
    if (limitNum !== undefined) labelParts.push(`limit ${limitNum}`);
    const id = beginRequest(labelParts.join(" · "));

    try {
      const base = knownBase ?? (await loadApiBase());
      if (id !== requestId.current) return;
      setBaseUrl(base);
      const markdown = await searchRecords(base, {
        q: q || undefined,
        day: dayStr || undefined,
        limit: limitNum,
      });
      if (id !== requestId.current) return;
      setResultText(markdown);
    } catch (err) {
      if (id !== requestId.current) return;
      setError(apiErrorMessage(err));
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  const doDaily = async (dateValue: string, knownBase?: string): Promise<void> => {
    const target = isValidDateString(dateValue) ? dateValue : formatLocalDate();
    const id = beginRequest(`日报 · ${target}`);

    try {
      const base = knownBase ?? (await loadApiBase());
      if (id !== requestId.current) return;
      setBaseUrl(base);
      const markdown = await fetchDaily(base, target);
      if (id !== requestId.current) return;
      setResultText(markdown);
    } catch (err) {
      if (id !== requestId.current) return;
      setError(apiErrorMessage(err));
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  useEffect(() => {
    let disposed = false;
    (async () => {
      const base = await loadApiBase();
      if (disposed) return;
      setBaseUrl(base);
      if (props.autoSearch) {
        if (props.initialMode === "daily") {
          const target = isValidDateString(props.initialDay)
            ? props.initialDay
            : formatLocalDate();
          await doDaily(target, base);
        } else {
          const initialQuery = (props.initialQuery ?? "").trim();
          if (initialQuery) {
            await doSearch(
              initialQuery,
              props.initialDay ?? "",
              props.initialLimit ?? "20",
              base
            );
          }
        }
      }
    })();
    return () => {
      disposed = true;
      requestId.current++;
    };
    // Intentionally run once on mount with the initial props.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event: Event) => {
    event.preventDefault();
    void doSearch(query, day, limit);
  };

  const handleTodayDaily = () => {
    void doDaily(formatLocalDate());
  };

  const isEmptyResult = hasSearched && !loading && !error && resultText.trim() === "";

  return (
    <div class="dt-root" data-plugin="daily-trace-entry">
      <style>{PLUGIN_CSS}</style>

      <div class="dt-header">
        <div>
          <h3 class="dt-title">每日留痕</h3>
          <div class="dt-sub">
            API: {baseUrl}（可在 设置 → 插件设置 → 每日留痕入口 ⚙ 修改）
          </div>
        </div>
        {props.onClose && (
          <button type="button" class="dt-btn dt-btn-close" onClick={props.onClose}>
            关闭
          </button>
        )}
      </div>

      <form class="dt-toolbar" onSubmit={handleSubmit}>
        <label class="dt-field dt-field-growth">
          <span>关键词</span>
          <input
            class="dt-input"
            type="text"
            value={query}
            placeholder="输入关键词，例如：周报、会议、项目名"
            onInput={(e) => setQuery(e.currentTarget.value)}
            aria-label="搜索关键词"
          />
        </label>
        <label class="dt-field">
          <span>日期过滤（可选）</span>
          <input
            class="dt-input"
            type="date"
            value={day}
            onInput={(e) => setDay(e.currentTarget.value)}
            aria-label="日期过滤"
          />
        </label>
        <label class="dt-field">
          <span>Limit</span>
          <input
            class="dt-input dt-input-num"
            type="number"
            min="1"
            step="1"
            value={limit}
            placeholder="20"
            onInput={(e) => setLimit(e.currentTarget.value)}
            aria-label="返回结果数量上限"
          />
        </label>
        <button type="submit" class="dt-btn dt-btn-primary" disabled={loading}>
          {loading ? "搜索中…" : "搜索"}
        </button>
        <button
          type="button"
          class="dt-btn"
          disabled={loading}
          onClick={handleTodayDaily}
        >
          今日日报
        </button>
      </form>

      {loading && (
        <div class="dt-status" role="status" aria-live="polite">
          正在请求每日留痕服务（{baseUrl}）…
        </div>
      )}

      {error && (
        <div class="dt-error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && !hasSearched && (
        <div class="dt-hint">
          输入关键词后点击「搜索」，或点击「今日日报」查看当天日报。也可以在笔记右键菜单中选择「在每日留痕中搜索」。
        </div>
      )}

      {isEmptyResult && <div class="dt-empty">没有找到结果（接口返回空内容）。</div>}

      {!loading && !error && resultText.trim() !== "" && (
        <div class="dt-result">
          <div class="dt-result-title">{resultTitle}</div>
          <div
            class="dt-markdown"
            /* markdownToSafeHtml escapes all source HTML before emitting whitelisted tags */
            dangerouslySetInnerHTML={{ __html: markdownToSafeHtml(resultText) }}
          />
        </div>
      )}
    </div>
  );
}
