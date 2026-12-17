/**
 * Scoped styles for the plugin UI. Injected via a <style> element in the
 * rendered components so the plugin also works when loaded as a dev plugin or
 * before any external CSS file is picked up by Blinko.
 */
export const PLUGIN_CSS = `
.dt-root { font-family: inherit; color: inherit; width: 100%; max-width: 860px; min-width: 280px; box-sizing: border-box; line-height: 1.5; }
.dt-root * { box-sizing: border-box; }
.dt-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.dt-title { font-size: 16px; font-weight: 600; margin: 0; }
.dt-sub { font-size: 12px; opacity: .7; margin-top: 2px; word-break: break-all; }
.dt-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-end; margin-bottom: 10px; }
.dt-field { display: flex; flex-direction: column; gap: 4px; font-size: 12px; opacity: .9; }
.dt-field-growth { flex: 1 1 220px; min-width: 180px; }
.dt-input { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(128,128,128,.4); background: rgba(128,128,128,.08); color: inherit; font-size: 14px; outline: none; width: 100%; }
.dt-input:focus { border-color: rgba(128,128,128,.8); }
.dt-input-num { width: 84px; }
.dt-btn { height: 34px; padding: 0 14px; border-radius: 8px; border: 1px solid rgba(128,128,128,.45); background: rgba(128,128,128,.12); color: inherit; cursor: pointer; font-size: 14px; white-space: nowrap; }
.dt-btn:hover:not(:disabled) { background: rgba(128,128,128,.22); }
.dt-btn:disabled { opacity: .55; cursor: not-allowed; }
.dt-btn-primary { background: #2563eb; border-color: #2563eb; color: #fff; }
.dt-btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.dt-btn-close { height: 28px; padding: 0 10px; }
.dt-status { padding: 10px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; background: rgba(128,128,128,.1); }
.dt-error { padding: 10px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; border: 1px solid rgba(239,68,68,.45); background: rgba(239,68,68,.1); color: #ef4444; white-space: pre-wrap; }
.dt-empty { padding: 16px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; background: rgba(128,128,128,.1); text-align: center; opacity: .8; }
.dt-hint { padding: 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; background: rgba(128,128,128,.08); opacity: .8; }
.dt-result { margin-top: 10px; border: 1px solid rgba(128,128,128,.3); border-radius: 8px; overflow: hidden; }
.dt-result-title { padding: 8px 12px; font-size: 12px; font-weight: 600; background: rgba(128,128,128,.12); border-bottom: 1px solid rgba(128,128,128,.25); }
.dt-markdown { padding: 12px; max-height: 55vh; overflow: auto; font-size: 14px; word-break: break-word; }
.dt-markdown > :first-child { margin-top: 0; }
.dt-markdown > :last-child { margin-bottom: 0; }
.dt-markdown .dt-p { margin: 0 0 8px; }
.dt-markdown .dt-heading { margin: 12px 0 6px; font-weight: 600; line-height: 1.3; }
.dt-markdown .dt-h1 { font-size: 18px; }
.dt-markdown .dt-h2 { font-size: 16px; }
.dt-markdown .dt-h3 { font-size: 15px; }
.dt-markdown .dt-h4, .dt-markdown .dt-h5, .dt-markdown .dt-h6 { font-size: 14px; }
.dt-markdown .dt-list { margin: 0 0 8px; padding-left: 22px; }
.dt-markdown .dt-li { margin: 2px 0; }
.dt-markdown .dt-quote { margin: 0 0 8px; padding: 4px 10px; border-left: 3px solid rgba(128,128,128,.5); opacity: .9; }
.dt-markdown .dt-quote .dt-p { margin: 2px 0; }
.dt-markdown .dt-pre { margin: 0 0 8px; padding: 10px; border-radius: 6px; background: rgba(128,128,128,.14); overflow: auto; font-size: 12px; }
.dt-markdown .dt-inline-code { padding: 1px 4px; border-radius: 4px; background: rgba(128,128,128,.16); font-size: 13px; }
.dt-markdown .dt-hr { border: none; border-top: 1px solid rgba(128,128,128,.35); margin: 10px 0; }
.dt-setting-row { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.dt-setting-label { font-size: 13px; font-weight: 600; }
.dt-setting-help { font-size: 12px; opacity: .7; }
.dt-setting-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.dt-setting-msg { font-size: 13px; margin-bottom: 10px; }
.dt-setting-msg-ok { color: #16a34a; }
.dt-setting-msg-err { color: #ef4444; }
.dt-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 16px; }
.dt-overlay-card { width: 100%; max-width: 900px; max-height: 90vh; overflow: auto; background: #fff; color: #111; border-radius: 12px; padding: 16px; box-shadow: 0 20px 60px rgba(0,0,0,.35); }
@media (prefers-color-scheme: dark) {
  .dt-overlay-card { background: #18181b; color: #f4f4f5; }
}
`;
