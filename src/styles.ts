/**
 * Scoped styles for the plugin UI. Injected via a <style> element in the
 * rendered components so the plugin also works when loaded as a dev plugin or
 * before any external CSS file is picked up by Blinko.
 *
 * Colors follow Blinko's theme CSS variables with sensible fallbacks so both
 * light and dark themes look native.
 */
export const PLUGIN_CSS = `
.dt-root {
  font-family: inherit;
  color: var(--foreground, inherit);
  width: 100%;
  max-width: 860px;
  min-width: 280px;
  box-sizing: border-box;
  line-height: 1.5;
}
.dt-root * { box-sizing: border-box; }
.dt-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.dt-header-main { min-width: 0; }
.dt-title { font-size: 17px; font-weight: 600; margin: 0; }
.dt-sub { font-size: 12px; opacity: .7; margin-top: 2px; word-break: break-all; }
.dt-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
.dt-search-box { flex: 1 1 260px; min-width: 180px; }
.dt-input {
  height: 38px;
  padding: 0 12px;
  border-radius: var(--radius, 8px);
  border: 1px solid var(--border, rgba(128,128,128,.35));
  background: var(--secondbackground, rgba(128,128,128,.08));
  color: inherit;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  width: 100%;
}
.dt-input::placeholder { color: inherit; opacity: .5; }
.dt-input:focus { border-color: var(--primary, rgba(128,128,128,.8)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary, #2563eb) 18%, transparent); }
.dt-date-field { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; opacity: .95; flex: 0 1 auto; }
.dt-date-label { opacity: .7; white-space: nowrap; }
.dt-input-date { width: 148px; padding: 0 8px; }
.dt-actions { display: flex; gap: 8px; flex: 0 0 auto; }
.dt-btn {
  min-height: 38px;
  padding: 0 14px;
  border-radius: var(--radius, 8px);
  border: 1px solid var(--border, rgba(128,128,128,.4));
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: background .15s ease, opacity .15s ease;
}
.dt-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--foreground, #888) 8%, transparent); }
.dt-btn:disabled { opacity: .55; cursor: not-allowed; }
.dt-btn-primary {
  background: var(--primary, #2563eb);
  border-color: var(--primary, #2563eb);
  color: var(--primary-foreground, #fff);
}
.dt-btn-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--primary, #2563eb) 88%, #000);
}
.dt-btn-secondary { background: var(--secondbackground, rgba(128,128,128,.08)); }
.dt-btn-close { min-height: 30px; padding: 0 10px; font-size: 13px; }
.dt-btn-retry { min-height: 30px; padding: 0 10px; font-size: 13px; }
.dt-link-btn {
  border: none;
  background: transparent;
  color: var(--primary, #2563eb);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
}
.dt-link-btn:hover { text-decoration: underline; }
.dt-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: var(--radius, 8px);
  font-size: 13px;
  margin-bottom: 10px;
  background: var(--secondbackground, rgba(128,128,128,.08));
  opacity: .85;
}
.dt-spinner {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  display: inline-block;
  animation: dt-spin .8s linear infinite;
}
@keyframes dt-spin { to { transform: rotate(360deg); } }
.dt-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius, 8px);
  font-size: 13px;
  margin-bottom: 10px;
  border: 1px solid color-mix(in srgb, #ef4444 45%, transparent);
  background: color-mix(in srgb, #ef4444 10%, transparent);
  color: color-mix(in srgb, #ef4444 82%, var(--foreground, #111));
}
.dt-error-text { white-space: pre-wrap; word-break: break-word; min-width: 0; }
.dt-guide {
  padding: 18px 14px;
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.06));
  border: 1px dashed var(--border, rgba(128,128,128,.3));
  text-align: center;
}
.dt-guide-title { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.dt-guide-hint { font-size: 13px; opacity: .75; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }
.dt-example {
  border: 1px solid var(--border, rgba(128,128,128,.35));
  background: var(--secondbackground, rgba(128,128,128,.08));
  color: inherit;
  font-family: inherit;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.dt-example:hover { border-color: var(--primary, #2563eb); color: var(--primary, #2563eb); }
.dt-results { margin-top: 4px; }
.dt-summary {
  padding: 10px 12px;
  border-radius: var(--radius, 10px);
  background: var(--secondbackground, rgba(128,128,128,.07));
  border: 1px solid var(--border, rgba(128,128,128,.25));
  margin-bottom: 12px;
}
.dt-summary-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.dt-summary-text { font-size: 14px; font-weight: 600; }
.dt-filter-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.dt-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  background: color-mix(in srgb, var(--primary, #2563eb) 12%, transparent);
  color: var(--foreground, inherit);
  border: 1px solid color-mix(in srgb, var(--primary, #2563eb) 25%, transparent);
  max-width: 100%;
  word-break: break-all;
}
.dt-chip-x {
  border: none;
  background: transparent;
  color: inherit;
  opacity: .65;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  padding: 1px 4px;
  border-radius: 999px;
}
.dt-chip-x:hover { opacity: 1; background: color-mix(in srgb, var(--foreground, #888) 12%, transparent); }
.dt-match-hint { font-size: 12px; opacity: .65; margin-top: 6px; }
.dt-card-list { display: flex; flex-direction: column; gap: 12px; max-height: 60vh; overflow-y: auto; padding: 1px 1px 4px; }
.dt-card {
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.07));
  color: var(--foreground, inherit);
  border: 1px solid var(--border, rgba(128,128,128,.28));
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.dt-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.dt-card-title {
  font-size: 15px;
  font-weight: 600;
  margin: 0;
  line-height: 1.4;
  min-width: 0;
  flex: 1 1 160px;
  word-break: break-word;
  overflow-wrap: anywhere;
}
.dt-badges { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; flex: 0 0 auto; }
.dt-badge {
  font-size: 11px;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid var(--border, rgba(128,128,128,.3));
  background: var(--secondbackground, rgba(128,128,128,.1));
  color: inherit;
  white-space: nowrap;
}
.dt-badge-date { opacity: .85; font-variant-numeric: tabular-nums; }
.dt-badge-kind { font-weight: 600; }
.dt-badge-warning {
  border-color: color-mix(in srgb, #f59e0b 45%, transparent);
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: color-mix(in srgb, #b45309 85%, var(--foreground, #111));
}
.dt-section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dt-highlights { gap: 6px; }
.dt-highlight {
  padding: 8px 10px;
  border-radius: var(--radius, 8px);
  background: color-mix(in srgb, var(--foreground, #888) 5%, transparent);
  border: 1px solid var(--border, rgba(128,128,128,.18));
  min-width: 0;
}
.dt-highlight-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 4px; }
.dt-tag {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  line-height: 1;
  padding: 3px 7px;
  border-radius: var(--radius, 6px);
  background: color-mix(in srgb, var(--primary, #2563eb) 14%, transparent);
  color: inherit;
  white-space: nowrap;
}
.dt-filename { font-size: 11px; opacity: .65; word-break: break-all; }
.dt-highlight-text { font-size: 13px; line-height: 1.65; word-break: break-word; overflow-wrap: anywhere; }
.dt-highlight-text .dt-mark, .dt-mark {
  background: color-mix(in srgb, var(--primary, #f59e0b) 28%, transparent);
  color: inherit;
  padding: 0 2px;
  border-radius: 3px;
  font-weight: 600;
}
.dt-section-row { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dt-section-label { font-size: 12px; opacity: .6; white-space: nowrap; padding-top: 3px; flex: 0 0 auto; }
.dt-chips { display: flex; flex-wrap: wrap; gap: 6px; min-width: 0; }
.dt-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--border, rgba(128,128,128,.28));
  background: var(--secondbackground, rgba(128,128,128,.08));
  color: inherit;
  font-size: 12px;
  line-height: 1.4;
  max-width: 100%;
  word-break: break-all;
}
.dt-chip-label { opacity: .6; }
.dt-chip-value { font-weight: 500; }
.dt-chip-file { border-radius: var(--radius, 8px); }
.dt-chip-link {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: border-color .15s ease, background .15s ease, color .15s ease;
}
.dt-chip-link:hover {
  border-color: var(--primary, #2563eb);
  background: color-mix(in srgb, var(--primary, #2563eb) 12%, transparent);
  color: var(--primary, #2563eb);
}
.dt-chip-link:focus-visible { outline: 2px solid var(--primary, #2563eb); outline-offset: 1px; }
.dt-chip-static { cursor: default; }
.dt-file-icon { display: inline-flex; align-items: center; opacity: .7; flex: 0 0 auto; }
.dt-ext-icon { display: inline-flex; align-items: center; opacity: .55; flex: 0 0 auto; }
.dt-filename-link {
  font-size: 11px;
  color: var(--primary, #2563eb);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  word-break: break-all;
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
}
.dt-filename-link:hover { opacity: .8; }
.dt-filename-static { font-size: 11px; opacity: .65; word-break: break-all; }
.dt-note { font-size: 11px; opacity: .6; padding-left: 44px; }
.dt-all-attachments { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border, rgba(128,128,128,.25)); }
.dt-all-attachments .dt-chips { gap: 6px; }
.dt-match-badge {
  display: inline-flex;
  align-items: center;
  font-size: 10px;
  line-height: 1;
  padding: 2px 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--primary, #2563eb) 14%, transparent);
  color: var(--primary, #2563eb);
  border: 1px solid color-mix(in srgb, var(--primary, #2563eb) 25%, transparent);
  white-space: nowrap;
}
.dt-toggle-attachments {
  align-self: flex-start;
  margin-top: 6px;
  min-height: 26px;
  padding: 0 8px;
  font-size: 12px;
  border: 1px solid var(--border, rgba(128,128,128,.35));
  border-radius: 999px;
  background: transparent;
  color: var(--primary, #2563eb);
  cursor: pointer;
  font-family: inherit;
}
.dt-toggle-attachments:hover { background: color-mix(in srgb, var(--primary, #2563eb) 10%, transparent); }
.dt-empty {
  padding: 28px 16px;
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.06));
  border: 1px dashed var(--border, rgba(128,128,128,.3));
  text-align: center;
}
.dt-empty-title { font-size: 14px; font-weight: 600; word-break: break-word; }
.dt-empty-hint { font-size: 12px; opacity: .65; margin-top: 6px; }
.dt-skeleton-list { display: flex; flex-direction: column; gap: 12px; margin-top: 4px; }
.dt-skeleton-card { gap: 8px; }
.dt-skeleton-line {
  height: 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--foreground, #888) 10%, transparent);
  width: 100%;
  animation: dt-pulse 1.2s ease-in-out infinite;
}
.dt-skeleton-title { height: 14px; width: 45%; }
.dt-skeleton-short { width: 65%; }
@keyframes dt-pulse { 0%, 100% { opacity: .45; } 50% { opacity: .9; } }
.dt-daily-card {
  margin-top: 4px;
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.07));
  color: var(--foreground, inherit);
  border: 1px solid var(--border, rgba(128,128,128,.28));
  overflow: hidden;
}
.dt-daily-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border, rgba(128,128,128,.24));
}
.dt-daily-title { font-size: 13px; font-weight: 600; }
.dt-daily-card .dt-btn-secondary { min-height: 32px; padding: 0 10px; font-size: 12px; }
.dt-markdown { padding: 14px; max-height: 55vh; overflow: auto; font-size: 14px; word-break: break-word; overflow-wrap: anywhere; }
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
.dt-markdown .dt-quote { margin: 0 0 8px; padding: 4px 10px; border-left: 3px solid var(--border, rgba(128,128,128,.5)); opacity: .9; }
.dt-markdown .dt-quote .dt-p { margin: 2px 0; }
.dt-markdown .dt-pre { margin: 0 0 8px; padding: 10px; border-radius: var(--radius, 6px); background: color-mix(in srgb, var(--foreground, #888) 9%, transparent); overflow: auto; font-size: 12px; }
.dt-markdown .dt-inline-code { padding: 1px 4px; border-radius: 4px; background: color-mix(in srgb, var(--foreground, #888) 12%, transparent); font-size: 13px; }
.dt-markdown .dt-hr { border: none; border-top: 1px solid var(--border, rgba(128,128,128,.35)); margin: 10px 0; }
.dt-setting-row { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.dt-setting-label { font-size: 13px; font-weight: 600; }
.dt-setting-help { font-size: 12px; opacity: .7; }
.dt-setting-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.dt-setting-msg { font-size: 13px; margin-bottom: 10px; }
.dt-setting-msg-ok { color: #16a34a; }
.dt-setting-msg-err { color: #ef4444; }
.dt-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 16px; }
.dt-overlay-card {
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow: auto;
  background: var(--background, #fff);
  color: var(--foreground, #111);
  border-radius: var(--radius-xl, 14px);
  padding: 16px;
  box-shadow: 0 20px 60px rgba(0,0,0,.35);
}
.dt-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(0, 0, 0, .78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;
}
.dt-lightbox-panel {
  width: 100%;
  max-width: 1100px;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #f4f4f5;
  min-width: 0;
}
.dt-lightbox-head, .dt-lightbox-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 10px;
  border-radius: var(--radius, 10px);
  background: rgba(24, 24, 27, .88);
  border: 1px solid rgba(255, 255, 255, .14);
  min-width: 0;
}
.dt-lightbox-name {
  font-size: 13px;
  font-weight: 600;
  word-break: break-all;
  overflow-wrap: anywhere;
  min-width: 0;
  flex: 1 1 120px;
}
.dt-lightbox-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; flex: 0 0 auto; }
.dt-lightbox-btn, .dt-lightbox-close {
  min-height: 32px;
  padding: 0 10px;
  font-size: 12px;
  text-decoration: none;
  color: #f4f4f5;
  border: 1px solid rgba(255, 255, 255, .25);
  border-radius: var(--radius, 8px);
  background: rgba(255, 255, 255, .08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;
}
.dt-lightbox-btn:hover, .dt-lightbox-close:hover { background: rgba(255, 255, 255, .18); }
.dt-lightbox-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  max-height: calc(100vh - 150px);
  overflow: hidden;
}
.dt-lightbox-img {
  display: block;
  max-width: 100%;
  max-height: calc(100vh - 150px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: var(--radius, 8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, .45);
  background: transparent;
}
.dt-lightbox-status {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 16px;
  font-size: 13px;
  color: #f4f4f5;
  background: rgba(24, 24, 27, .55);
  border-radius: var(--radius, 8px);
}
.dt-lightbox-error { color: #fecaca; }
.dt-lightbox-foot { font-size: 12px; }
@media (prefers-color-scheme: dark) {
  .dt-overlay-card { background: var(--background, #18181b); color: var(--foreground, #f4f4f5); }
}
@media (max-width: 640px) {
  .dt-root { max-width: 100%; min-width: 0; }
  .dt-toolbar { gap: 8px; align-items: stretch; }
  .dt-search-box { flex: 1 1 100%; min-width: 0; }
  .dt-date-field { flex: 1 1 auto; min-width: 0; }
  .dt-input-date { flex: 1 1 auto; width: 100%; min-width: 0; }
  .dt-actions { flex: 1 1 100%; }
  .dt-actions .dt-btn { flex: 1 1 0; min-height: 42px; }
  .dt-btn { min-height: 42px; }
  .dt-input { height: 42px; font-size: 16px; }
  .dt-card { padding: 12px; border-radius: var(--radius-xl, 12px); }
  .dt-card-list { max-height: 62vh; gap: 10px; }
  .dt-section-row { flex-direction: column; gap: 4px; }
  .dt-note { padding-left: 0; }
  .dt-markdown { padding: 12px; }
  .dt-overlay { padding: 10px; }
  .dt-overlay-card { padding: 12px; max-height: 94vh; }
  .dt-lightbox { padding: 8px; }
  .dt-lightbox-head, .dt-lightbox-foot { padding: 6px 8px; }
  .dt-lightbox-stage { max-height: calc(100vh - 170px); }
  .dt-lightbox-img { max-height: calc(100vh - 170px); }
  .dt-lightbox-actions .dt-lightbox-btn,
  .dt-lightbox-actions .dt-lightbox-close { min-height: 40px; padding: 0 12px; font-size: 13px; }
}
`;
