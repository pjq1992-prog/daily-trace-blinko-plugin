import { useEffect, useRef, useState } from "preact/hooks";
import type { JSXInternal } from "preact/src/jsx";
import {
  apiErrorMessage,
  fetchDaily,
  formatLocalDate,
  isValidDateString,
  searchRecordsJson,
} from "./core/api";
import { loadApiBase } from "./core/config";
import { markdownToSafeHtml } from "./core/markdown";
import {
  buildEmptyState,
  buildRecordCard,
  buildResultSummary,
  highlightTextHtml,
  normalizeRecordsResponse,
  type RecordCardModel,
  type RecordSearchResponse,
} from "./core/records";
import { PLUGIN_CSS } from "./styles";

export interface AppProps {
  initialQuery?: string;
  initialDay?: string;
  initialLimit?: string;
  initialMode?: "search" | "daily";
  autoSearch?: boolean;
  onClose?: () => void;
}

const DEFAULT_LIMIT = 20;
const EXAMPLE_KEYWORDS = ["发票", "合同", "项目名"];

const FILE_ICON =
  "<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6'/></svg>";

type Mode = "idle" | "search" | "daily";

interface SearchParams {
  q: string;
  day: string;
}

interface RecordCardProps {
  model: RecordCardModel;
  keywords: string;
}

function RecordCard({ model, keywords }: RecordCardProps): JSXInternal.Element {
  const entityTotal = model.entities.length + model.hiddenEntityCount;
  return (
    <article class="dt-card">
      <header class="dt-card-head">
        <h4 class="dt-card-title">{model.title}</h4>
        <div class="dt-badges">
          {model.day && <span class="dt-badge dt-badge-date">{model.day}</span>}
          <span class="dt-badge dt-badge-kind">{model.kindLabel}</span>
          {model.statusLabel && (
            <span
              class={`dt-badge dt-badge-status ${model.statusTone === "warning" ? "dt-badge-warning" : ""}`}
            >
              {model.statusLabel}
            </span>
          )}
        </div>
      </header>

      {model.highlights.length > 0 && (
        <section class="dt-section dt-highlights">
          {model.highlights.map((h) => (
            <div class="dt-highlight" key={h.key}>
              <div class="dt-highlight-meta">
                <span class="dt-tag dt-tag-field">{h.label}</span>
                {h.filename && <span class="dt-filename">{h.filename}</span>}
              </div>
              <div
                class="dt-highlight-text"
                /* highlightTextHtml escapes source text before emitting fixed <mark> tags */
                dangerouslySetInnerHTML={{
                  __html: highlightTextHtml(h.excerpt, keywords),
                }}
              />
            </div>
          ))}
        </section>
      )}

      {(model.entities.length > 0 || model.hiddenEntityCount > 0) && (
        <section class="dt-section dt-entities">
          <div class="dt-section-row">
            <span class="dt-section-label">匹配标签</span>
            <div class="dt-chips">
              {model.entities.map((e) => (
                <span class="dt-chip" key={e.key}>
                  <span class="dt-chip-label">{e.label}</span>
                  <span class="dt-chip-value">{e.value}</span>
                </span>
              ))}
            </div>
          </div>
          {model.hiddenEntityCount > 0 && (
            <div class="dt-note">
              共 {entityTotal} 个标签，已隐藏 {model.hiddenEntityCount} 个无关标签
            </div>
          )}
        </section>
      )}

      {(model.attachments.length > 0 || model.hiddenAttachmentCount > 0) && (
        <section class="dt-section dt-attachments">
          <div class="dt-section-row">
            <span class="dt-section-label">匹配附件</span>
            <div class="dt-chips">
              {model.attachments.map((a) => (
                <span class="dt-chip dt-chip-file" key={a.key}>
                  <span class="dt-file-icon" dangerouslySetInnerHTML={{ __html: FILE_ICON }} />
                  <span class="dt-chip-value">{a.filename}</span>
                </span>
              ))}
            </div>
          </div>
          {model.hiddenAttachmentCount > 0 && (
            <div class="dt-note">另有 {model.hiddenAttachmentCount} 个附件未匹配</div>
          )}
        </section>
      )}
    </article>
  );
}

function SkeletonCards(): JSXInternal.Element {
  return (
    <div class="dt-skeleton-list" aria-hidden="true">
      {[0, 1].map((i) => (
        <div class="dt-card dt-skeleton-card" key={i}>
          <div class="dt-skeleton-line dt-skeleton-title" />
          <div class="dt-skeleton-line" />
          <div class="dt-skeleton-line dt-skeleton-short" />
        </div>
      ))}
    </div>
  );
}

export function App(props: AppProps): JSXInternal.Element {
  const [query, setQuery] = useState(props.initialQuery ?? "");
  const [day, setDay] = useState(props.initialDay ?? "");
  const [mode, setMode] = useState<Mode>("idle");
  const [result, setResult] = useState<RecordSearchResponse | null>(null);
  const [searchParams, setSearchParams] = useState<SearchParams>({ q: "", day: "" });
  const [daily, setDaily] = useState<{ date: string; markdown: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);
  const retryAction = useRef<(() => void) | null>(null);

  const beginRequest = (): number => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);
    return id;
  };

  const doSearch = async (
    searchQuery: string,
    dayValue: string,
    knownBase?: string
  ): Promise<void> => {
    const q = searchQuery.trim();
    const dayStr = dayValue.trim();
    retryAction.current = () => void doSearch(q, dayStr, knownBase);

    if (!q && !dayStr) {
      setError("请输入关键词，或选择日期进行浏览。");
      setMode("idle");
      setResult(null);
      return;
    }
    if (dayStr && !isValidDateString(dayStr)) {
      setError("日期格式应为 YYYY-MM-DD。");
      return;
    }

    const id = beginRequest();
    setMode("search");
    setSearchParams({ q, day: dayStr });
    setResult(null);

    try {
      const base = knownBase ?? (await loadApiBase());
      if (id !== requestId.current) return;
      const payload = await searchRecordsJson(base, {
        q: q || undefined,
        day: dayStr || undefined,
        limit: DEFAULT_LIMIT,
      });
      if (id !== requestId.current) return;
      setResult(normalizeRecordsResponse(payload));
    } catch (err) {
      if (id !== requestId.current) return;
      setResult(null);
      setError(apiErrorMessage(err));
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  const doDaily = async (dateValue: string, knownBase?: string): Promise<void> => {
    const target = isValidDateString(dateValue) ? dateValue : formatLocalDate();
    retryAction.current = () => void doDaily(target, knownBase);
    const id = beginRequest();
    setMode("daily");
    setDaily(null);

    try {
      const base = knownBase ?? (await loadApiBase());
      if (id !== requestId.current) return;
      const markdown = await fetchDaily(base, target);
      if (id !== requestId.current) return;
      setDaily({ date: target, markdown });
    } catch (err) {
      if (id !== requestId.current) return;
      setDaily(null);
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
      if (props.autoSearch) {
        if (props.initialMode === "daily") {
          const target = isValidDateString(props.initialDay)
            ? props.initialDay
            : formatLocalDate();
          await doDaily(target, base);
        } else {
          const initialQuery = (props.initialQuery ?? "").trim();
          const initialDay = (props.initialDay ?? "").trim();
          if (initialQuery || initialDay) {
            await doSearch(initialQuery, initialDay, base);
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
    void doSearch(query, day);
  };

  const handleTodayDaily = () => {
    void doDaily(formatLocalDate());
  };

  const resetAll = () => {
    requestId.current++;
    setQuery("");
    setDay("");
    setResult(null);
    setDaily(null);
    setError(null);
    setLoading(false);
    setMode("idle");
    setSearchParams({ q: "", day: "" });
    retryAction.current = null;
  };

  const handleClearKeyword = () => {
    setQuery("");
    if (day.trim()) void doSearch("", day);
    else resetAll();
  };

  const handleClearDay = () => {
    setDay("");
    if (query.trim()) void doSearch(query, "");
    else resetAll();
  };

  const handleExample = (keyword: string) => {
    setQuery(keyword);
    void doSearch(keyword, day);
  };

  const summary =
    mode === "search" && result && !loading && !error
      ? buildResultSummary(result, searchParams)
      : null;
  const isEmptyResult =
    mode === "search" && result !== null && !loading && !error && result.records.length === 0;
  const emptyState = isEmptyResult ? buildEmptyState(searchParams) : null;

  return (
    <div class="dt-root" data-plugin="daily-trace-entry">
      <style>{PLUGIN_CSS}</style>

      <div class="dt-header">
        <div class="dt-header-main">
          <h3 class="dt-title">每日留痕</h3>
          {mode === "daily" && daily && (
            <span class="dt-sub">日报 · {daily.date}</span>
          )}
        </div>
        {props.onClose && (
          <button type="button" class="dt-btn dt-btn-close" onClick={props.onClose}>
            关闭
          </button>
        )}
      </div>

      <form class="dt-toolbar" onSubmit={handleSubmit}>
        <div class="dt-search-box">
          <input
            class="dt-input dt-input-keyword"
            type="text"
            value={query}
            placeholder="输入关键词搜索，例如：发票、合同、项目名"
            onInput={(e) => setQuery(e.currentTarget.value)}
            aria-label="搜索关键词"
          />
        </div>
        <label class="dt-date-field">
          <span class="dt-date-label">日期</span>
          <input
            class="dt-input dt-input-date"
            type="date"
            value={day}
            onInput={(e) => setDay(e.currentTarget.value)}
            aria-label="日期过滤（可选）"
          />
        </label>
        <div class="dt-actions">
          <button type="submit" class="dt-btn dt-btn-primary" disabled={loading}>
            {loading && mode === "search" ? "搜索中…" : "搜索"}
          </button>
          <button
            type="button"
            class="dt-btn dt-btn-secondary"
            disabled={loading}
            onClick={handleTodayDaily}
          >
            今日日报
          </button>
        </div>
      </form>

      {loading && (
        <div class="dt-status" role="status" aria-live="polite">
          <span class="dt-spinner" aria-hidden="true" />
          {mode === "daily" ? "正在加载日报…" : "正在搜索…"}
        </div>
      )}

      {error && (
        <div class="dt-error" role="alert">
          <div class="dt-error-text">{error}</div>
          {retryAction.current && (
            <button
              type="button"
              class="dt-btn dt-btn-retry"
              onClick={() => retryAction.current?.()}
            >
              重试
            </button>
          )}
        </div>
      )}

      {mode === "idle" && !error && !loading && (
        <div class="dt-guide">
          <div class="dt-guide-title">搜索每日留痕记录</div>
          <div class="dt-guide-hint">
            试试搜索：
            {EXAMPLE_KEYWORDS.map((keyword) => (
              <button
                type="button"
                class="dt-example"
                key={keyword}
                onClick={() => handleExample(keyword)}
              >
                {keyword}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && mode === "search" && <SkeletonCards />}

      {summary && result && (
        <div class="dt-results">
          <div class="dt-summary">
            <div class="dt-summary-line">
              <span class="dt-summary-text">{summary.text}</span>
              {summary.filters.length > 0 && (
                <button type="button" class="dt-link-btn" onClick={resetAll}>
                  重置
                </button>
              )}
            </div>
            {summary.filters.length > 0 && (
              <div class="dt-filter-chips">
                {summary.filters.map((chip) => (
                  <span class="dt-filter-chip" key={chip.key}>
                    <span>{chip.text}</span>
                    <button
                      type="button"
                      class="dt-chip-x"
                      aria-label={`清除${chip.label}筛选`}
                      onClick={
                        chip.key === "q" ? handleClearKeyword : handleClearDay
                      }
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            {summary.matchHint && <div class="dt-match-hint">{summary.matchHint}</div>}
          </div>

          {isEmptyResult && emptyState && (
            <div class="dt-empty">
              <div class="dt-empty-title">{emptyState.title}</div>
              <div class="dt-empty-hint">{emptyState.hint}</div>
            </div>
          )}

          {result.records.length > 0 && (
            <div class="dt-card-list">
              {result.records.map((record, index) => (
                <RecordCard
                  key={record.id || `record-${index}`}
                  model={buildRecordCard(record, index)}
                  keywords={searchParams.q}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {mode === "daily" && !loading && !error && daily && (
        <div class="dt-daily-card">
          <div class="dt-daily-head">
            <span class="dt-daily-title">每日日报 · {daily.date}</span>
            <button type="button" class="dt-btn dt-btn-secondary" onClick={resetAll}>
              返回搜索
            </button>
          </div>
          <div
            class="dt-markdown"
            /* markdownToSafeHtml escapes all source HTML before emitting whitelisted tags */
            dangerouslySetInnerHTML={{ __html: markdownToSafeHtml(daily.markdown) }}
          />
        </div>
      )}
    </div>
  );
}
