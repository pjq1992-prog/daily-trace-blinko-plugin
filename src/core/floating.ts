/**
 * Global floating entry button for the Daily Trace plugin.
 *
 * Blinko's addToolBarIcon only renders inside the note editor toolbar and
 * addRightClickMenu only inside note context menus. To guarantee an entry that
 * is visible on every Blinko page (desktop and mobile), this module mounts a
 * fixed-position button into document.body and keeps it alive across SPA
 * re-renders using a MutationObserver plus a lightweight interval fallback.
 */

export const FLOATING_ENTRY_ID = "dt-floating-entry";
export const FLOATING_ENTRY_STYLE_ID = "dt-floating-entry-style";

export const FLOATING_ENTRY_ICON =
  "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>";

export const FLOATING_ENTRY_CSS = `
#${FLOATING_ENTRY_ID} {
  position: fixed;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(128, 128, 128, .35);
  background: rgba(24, 24, 27, .88);
  color: #f4f4f5;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(0, 0, 0, .28);
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
#${FLOATING_ENTRY_ID}:hover { background: rgba(24, 24, 27, .98); }
#${FLOATING_ENTRY_ID}:active { transform: scale(.97); }
#${FLOATING_ENTRY_ID}:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }
#${FLOATING_ENTRY_ID} svg { flex: 0 0 auto; width: 16px; height: 16px; }
@media (max-width: 640px) {
  #${FLOATING_ENTRY_ID} {
    right: 12px;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    padding: 0 12px;
  }
}
`;

interface ObserverLike {
  observe(target: any, options: MutationObserverInit): void;
  disconnect(): void;
}

interface FloatingState {
  button: HTMLElement;
  onClick: () => void;
  listener: () => void;
  observer?: ObserverLike;
  intervalId?: number;
}

const states = new WeakMap<object, FloatingState>();

function getRuntime(doc: Document): any {
  try {
    return (doc as any).defaultView ?? (typeof window !== "undefined" ? window : undefined);
  } catch {
    return undefined;
  }
}

function ensureStyle(doc: Document) {
  if (doc.getElementById(FLOATING_ENTRY_STYLE_ID)) return;
  const style = doc.createElement("style");
  style.id = FLOATING_ENTRY_STYLE_ID;
  style.textContent = FLOATING_ENTRY_CSS;
  const target = doc.head ?? doc.body;
  target?.appendChild(style);
}

function createButton(doc: Document): HTMLElement {
  const button = doc.createElement("button");
  button.id = FLOATING_ENTRY_ID;
  button.setAttribute("type", "button");
  button.setAttribute("title", "每日留痕：搜索记录 / 查看日报");
  button.setAttribute("aria-label", "每日留痕");
  button.innerHTML = `${FLOATING_ENTRY_ICON}<span>每日留痕</span>`;
  return button;
}

/**
 * Mount the global floating entry button. Calling it again for the same
 * document reuses the existing button/style and only refreshes the click
 * callback, so repeated init never duplicates DOM nodes or listeners.
 *
 * Returns a cleanup function that removes the button, listener, observer,
 * interval and injected style.
 */
export function installFloatingEntry(
  doc: Document,
  onClick: () => void
): () => void {
  ensureStyle(doc);

  const existing = states.get(doc as unknown as object);
  if (existing) {
    existing.onClick = onClick;
    if (!doc.getElementById(FLOATING_ENTRY_ID)) {
      doc.body?.appendChild(existing.button);
    }
    return () => uninstallFloatingEntry(doc);
  }

  const button = createButton(doc);
  const state: FloatingState = {
    button,
    onClick,
    listener: () => {
      try {
        state.onClick();
      } catch (err) {
        console.warn("[daily-trace-entry] floating entry click failed", err);
      }
    },
  };
  button.addEventListener("click", state.listener);
  const handler = state.listener;

  doc.body?.appendChild(button);
  states.set(doc as unknown as object, state);

  const ensureMounted = () => {
    if (!states.has(doc as unknown as object)) return;
    ensureStyle(doc);
    const current = doc.getElementById(FLOATING_ENTRY_ID);
    if (!current) {
      doc.body?.appendChild(state.button);
    }
  };

  const runtime = getRuntime(doc);
  const ObserverCtor =
    runtime?.MutationObserver ??
    (typeof MutationObserver !== "undefined" ? MutationObserver : undefined);
  if (typeof ObserverCtor === "function") {
    try {
      const observer: ObserverLike = new ObserverCtor(() => ensureMounted());
      const target = doc.body ?? doc.documentElement;
      if (target) {
        observer.observe(target, { childList: true, subtree: true });
      }
      state.observer = observer;
    } catch (err) {
      console.warn("[daily-trace-entry] failed to observe floating entry", err);
    }
  }

  const setIntervalFn =
    runtime?.setInterval ??
    (typeof setInterval !== "undefined" ? setInterval : undefined);
  if (typeof setIntervalFn === "function") {
    try {
      state.intervalId = setIntervalFn(ensureMounted, 1500);
    } catch {
      // Ignore: MutationObserver still covers the common re-render case.
    }
  }

  return () => uninstallFloatingEntry(doc);
}

export function uninstallFloatingEntry(doc: Document) {
  const state = states.get(doc as unknown as object);
  if (state) {
    state.button.removeEventListener("click", state.listener);
    state.observer?.disconnect();
    if (state.intervalId !== undefined) {
      const runtime = getRuntime(doc);
      const clearIntervalFn =
        runtime?.clearInterval ??
        (typeof clearInterval !== "undefined" ? clearInterval : undefined);
      try {
        if (typeof clearIntervalFn === "function") clearIntervalFn(state.intervalId);
      } catch {
        // ignore cleanup failures
      }
    }
    state.button.remove?.();
    states.delete(doc as unknown as object);
  }

  doc.getElementById(FLOATING_ENTRY_ID)?.remove();
  doc.getElementById(FLOATING_ENTRY_STYLE_ID)?.remove();
}
