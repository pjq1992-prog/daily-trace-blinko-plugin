import { useEffect, useRef, useState } from "preact/hooks";
import type { JSXInternal } from "preact/src/jsx";
import {
  apiErrorMessage,
  buildFileUrl,
  fetchDaily,
  formatLocalDate,
  isValidDateString,
  searchRecordsJson,
} from "./core/api";
import {
  getCachedBaseUrl,
  getCachedFileToken,
  loadApiBase,
  loadFileToken,
} from "./core/config";
import {
  FLOATING_PANEL_CLOSE_EVENT,
  FLOATING_PANEL_OPEN_EVENT,
} from "./core/floating";
import { markdownToSafeHtml } from "./core/markdown";
import {
  buildEmptyState,
  buildRecordCard,
  buildResultSummary,
  findAttachmentByName,
  highlightTextHtml,
  normalizeRecordsResponse,
  type CardAttachment,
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

const EXTERNAL_ICON =
  "<svg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/><path d='M15 3h6v6'/><path d='M10 14 21 3'/></svg>";

type Mode = "idle" | "search" | "daily";

interface SearchParams {
  q: string;
  day: string;
}

interface PreviewItem {
  filename: string;
  url: string;
  downloadUrl: string;
}

interface AppConfig {
  base: string;
  token: string;
}

interface AttachmentChipProps {
  attachment: CardAttachment;
  baseUrl: string;
  fileToken: string;
  onPreview: (item: PreviewItem) => void;
  showMatchedBadge?: boolean;
}

function AttachmentChip({
  attachment,
  baseUrl,
  fileToken,
  onPreview,
  showMatchedBadge,
}: AttachmentChipProps): JSXInternal.Element {
  const url = attachment.id ? buildFileUrl(baseUrl, attachment.id, fileToken) : null;
  const handleClick = (event: any) => {
    if (!attachment.previewable) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!attachment.id || !url) return;
    onPreview({
      filename: attachment.filename,
      url,
      downloadUrl: buildFileUrl(baseUrl, attachment.id, fileToken, { download: true }),
    });
  };
  const content = (
    <>
      <span class="dt-file-icon" dangerouslySetInnerHTML={{ __html: FILE_ICON }} />
      <span class="dt-chip-value">{attachment.filename}</span>
      {showMatchedBadge && attachment.matched && (
        <span class="dt-match-badge">匹配</span>
      )}
      {url && (
        <span
          class="dt-ext-icon"
          title={attachment.previewable ? "点击预览图片；右键/长按可新标签打开" : "新标签打开附件"}
          dangerouslySetInnerHTML={{ __html: EXTERNAL_ICON }}
        />
      )}
    </>
  );
  if (!url) {
    return <span class="dt-chip dt-chip-file dt-chip-static">{content}</span>;
  }
  return (
    <a
      class="dt-chip dt-chip-file dt-chip-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={attachment.previewable ? "点击预览图片；右键/长按可新标签打开" : "新标签打开附件"}
      onClick={handleClick}
    >
      {content}
    </a>
  );
}

interface RecordCardProps {
  model: RecordCardModel;
  keywords: string;
  baseUrl: string;
  fileToken: string;
  onPreview: (item: PreviewItem) => void;
}

function RecordCard({
  model,
  keywords,
  baseUrl,
  fileToken,
  onPreview,
}: RecordCardProps): JSXInternal.Element {
  const [expandedAttachments, setExpandedAttachments] = useState(false);
  const entityTotal = model.entities.length + model.hiddenEntityCount;
  const allAttachmentLookup = [...model.attachments, ...model.allAttachments];
  const hasAttachmentSection =
    model.attachments.length > 0 ||
    model.showAllAttachments ||
    model.hiddenAttachmentCount > 0;

  const previewAttachment = (attachment: CardAttachment) => {
    if (!attachment.id) return;
    onPreview({
      filename: attachment.filename,
      url: buildFileUrl(baseUrl, attachment.id, fileToken),
      downloadUrl: buildFileUrl(baseUrl, attachment.id, fileToken, { download: true }),
    });
  };

  const renderHighlightFilename = (filename: string) => {
    const attachment = findAttachmentByName(allAttachmentLookup, filename);
    if (!attachment || !attachment.id) {
      return <span class="dt-filename-static">{filename}</span>;
    }
    const url = buildFileUrl(baseUrl, attachment.id, fileToken);
    const handleClick = (event: any) => {
      if (!attachment.previewable) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      previewAttachment(attachment);
    };
    return (
      <a
        class="dt-filename-link"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={attachment.previewable ? "点击预览图片；右键/长按可新标签打开" : "新标签打开附件"}
        onClick={handleClick}
      >
        {filename}
      </a>
    );
  };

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
                {h.filename && renderHighlightFilename(h.filename)}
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

      {hasAttachmentSection && (
        <section class="dt-section dt-attachments">
          <div class="dt-section-row">
            <span class="dt-section-label">匹配附件</span>
            <div class="dt-chips">
              {model.attachments.map((a) => (
                <AttachmentChip
                  key={a.key}
                  attachment={a}
                  baseUrl={baseUrl}
                  fileToken={fileToken}
                  onPreview={onPreview}
                />
              ))}
            </div>
          </div>
          {model.showAllAttachments && (
            <>
              <button
                type="button"
                class="dt-toggle-attachments"
                aria-expanded={expandedAttachments}
                onClick={() => setExpandedAttachments((value) => !value)}
              >
                {expandedAttachments
                  ? "收起附件"
                  : `查看全部 ${model.allAttachments.length} 个附件`}
              </button>
              {expandedAttachments && (
                <div class="dt-all-attachments">
                  <div class="dt-chips">
                    {model.allAttachments.map((a) => (
                      <AttachmentChip
                        key={a.key}
                        attachment={a}
                        baseUrl={baseUrl}
                        fileToken={fileToken}
                        onPreview={onPreview}
                        showMatchedBadge
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
          {!model.showAllAttachments && model.hiddenAttachmentCount > 0 && (
            <div class="dt-note">另有 {model.hiddenAttachmentCount} 个附件未匹配</div>
          )}
        </section>
      )}
    </article>
  );
}

interface LightboxProps {
  item: PreviewItem;
  onClose: () => void;
}

function Lightbox({ item, onClose }: LightboxProps): JSXInternal.Element {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (typeof event.preventDefault === "function") event.preventDefault();
      if (typeof event.stopPropagation === "function") event.stopPropagation();
      if (typeof (event as any).stopImmediatePropagation === "function") {
        (event as any).stopImmediatePropagation();
      }
      onClose();
    };
    if (typeof document !== "undefined") {
      document.addEventListener("keydown", handleKeyDown, true);
    }
    let previousOverflow: string | null = null;
    try {
      if (document.body?.style) {
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }
    } catch {
      previousOverflow = null;
    }
    return () => {
      if (typeof document !== "undefined") {
        document.removeEventListener("keydown", handleKeyDown, true);
      }
      try {
        if (document.body?.style && previousOverflow !== null) {
          document.body.style.overflow = previousOverflow;
        }
      } catch {
        // ignore cleanup failures
      }
    };
    // Re-run when switching attachments or updating the close callback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.url]);

  return (
    <div
      class="dt-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`图片预览：${item.filename}`}
      onClick={(event: any) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div class="dt-lightbox-panel">
        <div class="dt-lightbox-head">
          <span class="dt-lightbox-name">{item.filename}</span>
          <div class="dt-lightbox-actions">
            <a
              class="dt-lightbox-btn"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              新标签打开
            </a>
            <a class="dt-lightbox-btn" href={item.downloadUrl} download={item.filename}>
              下载
            </a>
            <button type="button" class="dt-lightbox-close" onClick={onClose}>
              关闭
            </button>
          </div>
        </div>
        <div class="dt-lightbox-stage">
          {status === "loading" && <div class="dt-lightbox-status">图片加载中…</div>}
          {status === "error" && (
            <div class="dt-lightbox-status dt-lightbox-error">
              图片加载失败：可尝试点击「新标签打开」，或检查设置中的文件访问 Token 是否正确。
            </div>
          )}
          <img
            class="dt-lightbox-img"
            src={item.url}
            alt={item.filename}
            style={status === "loaded" ? undefined : { opacity: 0 }}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        </div>
        <div class="dt-lightbox-foot">
          <span class="dt-lightbox-name">{item.filename}</span>
          <div class="dt-lightbox-actions">
            <a
              class="dt-lightbox-btn"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              新标签打开
            </a>
            <a class="dt-lightbox-btn" href={item.downloadUrl} download={item.filename}>
              下载
            </a>
          </div>
        </div>
      </div>
    </div>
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
  const [apiBase, setApiBase] = useState(getCachedBaseUrl());
  const [fileToken, setFileToken] = useState(getCachedFileToken());
  const [preview, setPreview] = useState<PreviewItem | null>(null);
  const requestId = useRef(0);
  const retryAction = useRef<(() => void) | null>(null);

  const beginRequest = (): number => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);
    return id;
  };

  const loadConfig = async (): Promise<AppConfig> => {
    const [base, token] = await Promise.all([loadApiBase(), loadFileToken()]);
    setApiBase(base);
    setFileToken(token);
    return { base, token };
  };

  const doSearch = async (
    searchQuery: string,
    dayValue: string,
    knownConfig?: AppConfig
  ): Promise<void> => {
    const q = searchQuery.trim();
    const dayStr = dayValue.trim();
    retryAction.current = () => void doSearch(q, dayStr, knownConfig);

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
      const config = knownConfig ?? (await loadConfig());
      if (id !== requestId.current) return;
      const payload = await searchRecordsJson(config.base, {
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
      const [base, token] = await Promise.all([loadApiBase(), loadFileToken()]);
      if (disposed) return;
      setApiBase(base);
      setFileToken(token);
      const config: AppConfig = { base, token };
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
            await doSearch(initialQuery, initialDay, config);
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

  useEffect(() => {
    if (typeof document === "undefined") return;
    try {
      const event =
        typeof Event === "function"
          ? new Event(FLOATING_PANEL_OPEN_EVENT)
          : ({ type: FLOATING_PANEL_OPEN_EVENT } as any);
      document.dispatchEvent(event);
    } catch {
      // Custom events are optional in non-browser environments.
    }
    return () => {
      try {
        if (typeof document === "undefined") return;
        const event =
          typeof Event === "function"
            ? new Event(FLOATING_PANEL_CLOSE_EVENT)
            : ({ type: FLOATING_PANEL_CLOSE_EVENT } as any);
        document.dispatchEvent(event);
      } catch {
        // ignore
      }
    };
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
    setPreview(null);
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

  const openPreview = (item: PreviewItem) => setPreview(item);
  const closePreview = () => setPreview(null);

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
                  baseUrl={apiBase}
                  fileToken={fileToken}
                  onPreview={openPreview}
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

      {preview && (
        <Lightbox key={preview.url} item={preview} onClose={closePreview} />
      )}
    </div>
  );
}
