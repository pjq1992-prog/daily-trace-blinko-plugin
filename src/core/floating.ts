/**
 * Global floating entry button for the Daily Trace plugin.
 *
 * Blinko's addToolBarIcon only renders inside the note editor toolbar and
 * addRightClickMenu only inside note context menus. To guarantee an entry that
 * is visible on every Blinko page (desktop and mobile), this module mounts a
 * fixed-position button into document.body and keeps it alive across SPA
 * re-renders using a MutationObserver plus a lightweight interval fallback.
 *
 * v1.0.3 adds Pointer Events dragging with viewport clamping, edge snapping
 * and ratio-based position persistence, plus hiding while the plugin panel is
 * open (driven by `dt-panel-open` / `dt-panel-close` document events).
 */

export const FLOATING_ENTRY_ID = "dt-floating-entry";
export const FLOATING_ENTRY_STYLE_ID = "dt-floating-entry-style";
export const FLOATING_POS_STORAGE_KEY = "dt-floating-pos-v1";
export const FLOATING_PANEL_OPEN_EVENT = "dt-panel-open";
export const FLOATING_PANEL_CLOSE_EVENT = "dt-panel-close";
export const FLOATING_DRAGGING_CLASS = "dt-floating-dragging";
export const FLOATING_HIDDEN_CLASS = "dt-floating-hidden";
export const DRAG_THRESHOLD_PX = 5;
export const VIEWPORT_MARGIN_PX = 8;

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
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: none;
  box-shadow: 0 6px 20px rgba(0, 0, 0, .28);
  -webkit-tap-highlight-color: transparent;
  transition: left .18s ease, top .18s ease, opacity .15s ease, visibility .15s ease;
}
#${FLOATING_ENTRY_ID}:hover { background: rgba(24, 24, 27, .98); }
#${FLOATING_ENTRY_ID}:active { transform: scale(.97); }
#${FLOATING_ENTRY_ID}:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }
#${FLOATING_ENTRY_ID} svg { flex: 0 0 auto; width: 16px; height: 16px; }
#${FLOATING_ENTRY_ID}.${FLOATING_DRAGGING_CLASS} {
  cursor: grabbing;
  transition: none !important;
}
#${FLOATING_ENTRY_ID}.${FLOATING_DRAGGING_CLASS}:active { transform: none; }
#${FLOATING_ENTRY_ID}.${FLOATING_HIDDEN_CLASS} {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
@media (max-width: 768px) {
  #${FLOATING_ENTRY_ID} {
    right: 12px;
    bottom: calc(80px + env(safe-area-inset-bottom, 0px));
    padding: 0 12px;
  }
}
`;

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface ViewportSize {
  width: number;
  height: number;
}

export interface FloatingRatios {
  xRatio: number;
  yRatio: number;
}

export interface SnappedPosition {
  left: number;
  top: number;
  edge: "left" | "right";
}

function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

function clamp01(value: number): number {
  return clampNumber(value, 0, 1);
}

/**
 * Clamp a rectangle so the whole element stays inside the viewport with at
 * least `margin` px on every side. If the viewport is smaller than the
 * element, the element is pinned to the top/left margin.
 */
export function clampRect(
  rect: Rect,
  viewport: ViewportSize,
  margin: number = VIEWPORT_MARGIN_PX
): Rect {
  const width = Math.max(0, Number.isFinite(rect.width) ? rect.width : 0);
  const height = Math.max(0, Number.isFinite(rect.height) ? rect.height : 0);
  const vw = Number.isFinite(viewport.width) ? viewport.width : 0;
  const vh = Number.isFinite(viewport.height) ? viewport.height : 0;
  const maxLeft = Math.max(margin, vw - margin - width);
  const maxTop = Math.max(margin, vh - margin - height);
  return {
    left: clampNumber(rect.left, margin, maxLeft),
    top: clampNumber(rect.top, margin, maxTop),
    width,
    height,
  };
}

/**
 * Snap a rectangle to the nearest horizontal viewport edge (left or right)
 * while keeping its current vertical position clamped inside the viewport.
 */
export function snapToEdge(
  rect: Rect,
  viewport: ViewportSize,
  margin: number = VIEWPORT_MARGIN_PX
): SnappedPosition {
  const clamped = clampRect(rect, viewport, margin);
  const rightLeft = Math.max(margin, viewport.width - margin - clamped.width);
  const centerX = clamped.left + clamped.width / 2;
  const edge: "left" | "right" = centerX <= viewport.width / 2 ? "left" : "right";
  return {
    left: edge === "left" ? margin : rightLeft,
    top: clamped.top,
    edge,
  };
}

/**
 * Convert an absolute rectangle into ratios of available travel (0 = left/top
 * margin, 1 = right/bottom margin) so the position survives resize/rotation.
 */
export function positionToRatios(
  rect: Rect,
  viewport: ViewportSize,
  margin: number = VIEWPORT_MARGIN_PX
): FloatingRatios {
  const travelX = Math.max(0, viewport.width - rect.width - margin * 2);
  const travelY = Math.max(0, viewport.height - rect.height - margin * 2);
  return {
    xRatio: travelX > 0 ? clamp01((rect.left - margin) / travelX) : 0,
    yRatio: travelY > 0 ? clamp01((rect.top - margin) / travelY) : 0,
  };
}

/**
 * Convert stored ratios back into an absolute position for the given viewport
 * and button size, then clamp it into the viewport.
 */
export function positionFromRatios(
  ratios: FloatingRatios,
  size: Size,
  viewport: ViewportSize,
  margin: number = VIEWPORT_MARGIN_PX
): { left: number; top: number } {
  const travelX = Math.max(0, viewport.width - size.width - margin * 2);
  const travelY = Math.max(0, viewport.height - size.height - margin * 2);
  const left = margin + clamp01(ratios.xRatio) * travelX;
  const top = margin + clamp01(ratios.yRatio) * travelY;
  const clamped = clampRect(
    { left, top, width: size.width, height: size.height },
    viewport,
    margin
  );
  return { left: clamped.left, top: clamped.top };
}

export function parseFloatingRatios(raw: unknown): FloatingRatios | null {
  let value: unknown = raw;
  if (typeof raw === "string") {
    try {
      value = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const obj = value as Record<string, unknown>;
  const xRatio = Number(obj.xRatio);
  const yRatio = Number(obj.yRatio);
  if (!Number.isFinite(xRatio) || !Number.isFinite(yRatio)) return null;
  return { xRatio: clamp01(xRatio), yRatio: clamp01(yRatio) };
}

interface ObserverLike {
  observe(target: any, options: MutationObserverInit): void;
  disconnect(): void;
}

interface DragSession {
  pointerId: number | null;
  startX: number;
  startY: number;
  startLeft: number;
  startTop: number;
  lastLeft: number;
  lastTop: number;
  width: number;
  height: number;
  dragging: boolean;
}

interface FloatingState {
  button: HTMLElement;
  onClick: () => void;
  listener: (event?: any) => void;
  pointerDownListener: (event?: any) => void;
  pointerMoveListener: (event?: any) => void;
  pointerUpListener: (event?: any) => void;
  resizeListener: () => void;
  panelOpenListener: () => void;
  panelCloseListener: () => void;
  observer?: ObserverLike;
  intervalId?: number;
  drag: DragSession | null;
  ratios: FloatingRatios | null;
  openPanels: number;
  hidden: boolean;
  suppressClick: boolean;
}

const states = new WeakMap<object, FloatingState>();

function getRuntime(doc: Document): any {
  try {
    return (doc as any).defaultView ?? (typeof window !== "undefined" ? window : undefined);
  } catch {
    return undefined;
  }
}

function getStorage(doc?: Document | null): any {
  try {
    const target = doc ?? (typeof document !== "undefined" ? document : null);
    const runtime = target ? getRuntime(target) : typeof window !== "undefined" ? window : undefined;
    const candidate = runtime?.localStorage ?? (target as any)?.localStorage;
    return candidate ?? null;
  } catch {
    return null;
  }
}

function loadStoredRatios(doc: Document): FloatingRatios | null {
  const storage = getStorage(doc);
  if (!storage || typeof storage.getItem !== "function") return null;
  try {
    return parseFloatingRatios(storage.getItem(FLOATING_POS_STORAGE_KEY));
  } catch {
    return null;
  }
}

function saveStoredRatios(doc: Document, ratios: FloatingRatios): void {
  const storage = getStorage(doc);
  if (!storage || typeof storage.setItem !== "function") return;
  try {
    storage.setItem(FLOATING_POS_STORAGE_KEY, JSON.stringify(ratios));
  } catch {
    // Best-effort persistence only (privacy mode / quota errors).
  }
}

function clearStoredRatios(doc?: Document | null): void {
  const storage = getStorage(doc);
  if (!storage || typeof storage.removeItem !== "function") return;
  try {
    storage.removeItem(FLOATING_POS_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Whether the plugin panel currently exists in the DOM. Blinko's showDialog
 * clears its container innerHTML on close without unmounting the Preact tree,
 * so mount/unmount events alone are not reliable; DOM presence is authoritative.
 */
export function hasOpenPanel(doc: Document): boolean {
  try {
    const target = doc as any;
    if (typeof target.querySelector === "function") {
      return Boolean(target.querySelector(".dt-root, .dt-overlay"));
    }
  } catch {
    // Fall through: treat missing querySelector support as no panel.
  }
  return false;
}

/**
 * Sync the floating button visibility with the actual DOM: hidden while a
 * `.dt-root` / `.dt-overlay` panel exists, restored otherwise. Always keeps
 * the button mounted and preserves its inline drag position style.
 */
function syncVisibility(doc: Document, state: FloatingState): void {
  const panelOpen = hasOpenPanel(doc);
  if (panelOpen) {
    state.hidden = true;
    addClass(state.button, FLOATING_HIDDEN_CLASS);
    return;
  }
  // No panel in the DOM: stale open/close events must never keep it hidden.
  state.openPanels = 0;
  state.hidden = false;
  removeClass(state.button, FLOATING_HIDDEN_CLASS);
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
  button.setAttribute("title", "每日留痕：搜索记录 / 查看日报（可拖动）");
  button.setAttribute("aria-label", "每日留痕");
  button.innerHTML = `${FLOATING_ENTRY_ICON}<span>每日留痕</span>`;
  return button;
}

function addClass(el: HTMLElement, cls: string) {
  const classList = (el as any).classList;
  if (classList && typeof classList.add === "function") {
    classList.add(cls);
    return;
  }
  const current = String((el as any).className ?? "");
  const parts = current.split(/\s+/).filter(Boolean);
  if (!parts.includes(cls)) {
    parts.push(cls);
    (el as any).className = parts.join(" ");
  }
}

function removeClass(el: HTMLElement, cls: string) {
  const classList = (el as any).classList;
  if (classList && typeof classList.remove === "function") {
    classList.remove(cls);
    return;
  }
  const current = String((el as any).className ?? "");
  const parts = current.split(/\s+/).filter(Boolean).filter((part) => part !== cls);
  (el as any).className = parts.join(" ");
}

function hasClass(el: HTMLElement, cls: string): boolean {
  const classList = (el as any).classList;
  if (classList && typeof classList.contains === "function") {
    return classList.contains(cls);
  }
  const current = String((el as any).className ?? "");
  return current.split(/\s+/).includes(cls);
}

function readViewport(doc: Document): ViewportSize {
  const runtime = getRuntime(doc) as any;
  let width = Number(runtime?.innerWidth);
  let height = Number(runtime?.innerHeight);
  if (!Number.isFinite(width) || width <= 0) {
    width = Number((doc as any).documentElement?.clientWidth ?? 0);
  }
  if (!Number.isFinite(height) || height <= 0) {
    height = Number((doc as any).documentElement?.clientHeight ?? 0);
  }
  return {
    width: Number.isFinite(width) && width > 0 ? width : 0,
    height: Number.isFinite(height) && height > 0 ? height : 0,
  };
}

function parsePx(value: unknown, fallback: number): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = parseFloat(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function readRect(el: HTMLElement): Rect {
  let rect: any = null;
  try {
    rect = typeof (el as any).getBoundingClientRect === "function"
      ? (el as any).getBoundingClientRect()
      : null;
  } catch {
    rect = null;
  }
  const style = (el as any).style;
  const width =
    rect && Number.isFinite(rect.width) && rect.width > 0
      ? rect.width
      : Number((el as any).offsetWidth) > 0
        ? Number((el as any).offsetWidth)
        : 96;
  const height =
    rect && Number.isFinite(rect.height) && rect.height > 0
      ? rect.height
      : Number((el as any).offsetHeight) > 0
        ? Number((el as any).offsetHeight)
        : 44;
  const left =
    rect && Number.isFinite(rect.left)
      ? rect.left
      : parsePx(style?.left, 0);
  const top =
    rect && Number.isFinite(rect.top)
      ? rect.top
      : parsePx(style?.top, 0);
  return { left, top, width, height };
}

function applyPosition(button: HTMLElement, left: number, top: number) {
  const style = (button as any).style;
  if (!style) return;
  style.left = `${Math.round(left)}px`;
  style.top = `${Math.round(top)}px`;
  style.right = "auto";
  style.bottom = "auto";
}

function clearPositionStyle(button: HTMLElement | null | undefined) {
  const style = (button as any)?.style;
  if (!style) return;
  style.left = "";
  style.top = "";
  style.right = "";
  style.bottom = "";
}

function applyRatios(doc: Document, state: FloatingState, ratios: FloatingRatios) {
  const viewport = readViewport(doc);
  if (viewport.width <= 0 || viewport.height <= 0) return;
  const rect = readRect(state.button);
  const pos = positionFromRatios(
    ratios,
    { width: rect.width, height: rect.height },
    viewport,
    VIEWPORT_MARGIN_PX
  );
  applyPosition(state.button, pos.left, pos.top);
}

function docOn(doc: Document, type: string, listener: (event?: any) => void) {
  try {
    (doc as any).addEventListener?.(type, listener);
  } catch {
    // ignore
  }
}

function docOff(doc: Document, type: string, listener: (event?: any) => void) {
  try {
    (doc as any).removeEventListener?.(type, listener);
  } catch {
    // ignore
  }
}

/**
 * Mount the global floating entry button. Calling it again for the same
 * document reuses the existing button/style and only refreshes the click
 * callback, so repeated init never duplicates DOM nodes or listeners.
 *
 * Returns a cleanup function that removes the button, listeners, observer,
 * interval and injected style. Drag position memory in localStorage is kept.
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
    listener: () => undefined,
    pointerDownListener: () => undefined,
    pointerMoveListener: () => undefined,
    pointerUpListener: () => undefined,
    resizeListener: () => undefined,
    panelOpenListener: () => undefined,
    panelCloseListener: () => undefined,
    drag: null,
    ratios: null,
    openPanels: 0,
    hidden: false,
    suppressClick: false,
  };

  state.listener = (event?: any) => {
    syncVisibility(doc, state);
    if (state.hidden) {
      state.suppressClick = false;
      if (event && typeof event.preventDefault === "function") event.preventDefault();
      if (event && typeof event.stopPropagation === "function") event.stopPropagation();
      return;
    }
    if (state.suppressClick) {
      state.suppressClick = false;
      if (event && typeof event.preventDefault === "function") event.preventDefault();
      if (event && typeof event.stopPropagation === "function") event.stopPropagation();
      return;
    }
    try {
      state.onClick();
    } catch (err) {
      console.warn("[daily-trace-entry] floating entry click failed", err);
    }
  };

  state.pointerDownListener = (event?: any) => {
    if (!event) return;
    syncVisibility(doc, state);
    if (state.hidden) return;
    if (state.drag) return;
    if (event.isPrimary === false) return;
    if (typeof event.button === "number" && event.button !== 0) return;
    state.suppressClick = false;
    const rect = readRect(button);
    const pointerId = typeof event.pointerId === "number" ? event.pointerId : null;
    state.drag = {
      pointerId,
      startX: Number(event.clientX) || 0,
      startY: Number(event.clientY) || 0,
      startLeft: rect.left,
      startTop: rect.top,
      lastLeft: rect.left,
      lastTop: rect.top,
      width: rect.width,
      height: rect.height,
      dragging: false,
    };
    if (pointerId !== null) {
      try {
        (button as any).setPointerCapture?.(pointerId);
      } catch {
        // Pointer capture is an enhancement; document listeners still work.
      }
    }
    docOn(doc, "pointermove", state.pointerMoveListener);
    docOn(doc, "pointerup", state.pointerUpListener);
    docOn(doc, "pointercancel", state.pointerUpListener);
  };

  state.pointerMoveListener = (event?: any) => {
    const drag = state.drag;
    if (!drag || !event) return;
    if (drag.pointerId !== null && event.pointerId !== undefined && event.pointerId !== drag.pointerId) {
      return;
    }
    const dx = (Number(event.clientX) || 0) - drag.startX;
    const dy = (Number(event.clientY) || 0) - drag.startY;
    if (!drag.dragging) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      drag.dragging = true;
      state.suppressClick = true;
      addClass(button, FLOATING_DRAGGING_CLASS);
    }
    if (typeof event.preventDefault === "function") event.preventDefault();
    const viewport = readViewport(doc);
    if (viewport.width <= 0 || viewport.height <= 0) return;
    const clamped = clampRect(
      {
        left: drag.startLeft + dx,
        top: drag.startTop + dy,
        width: drag.width,
        height: drag.height,
      },
      viewport,
      VIEWPORT_MARGIN_PX
    );
    drag.lastLeft = clamped.left;
    drag.lastTop = clamped.top;
    applyPosition(button, clamped.left, clamped.top);
  };

  state.pointerUpListener = (event?: any) => {
    const drag = state.drag;
    if (!drag) return;
    if (drag.pointerId !== null && event?.pointerId !== undefined && event.pointerId !== drag.pointerId) {
      return;
    }
    docOff(doc, "pointermove", state.pointerMoveListener);
    docOff(doc, "pointerup", state.pointerUpListener);
    docOff(doc, "pointercancel", state.pointerUpListener);
    if (drag.pointerId !== null) {
      try {
        (button as any).releasePointerCapture?.(drag.pointerId);
      } catch {
        // ignore
      }
    }
    state.drag = null;
    if (!drag.dragging) return;
    removeClass(button, FLOATING_DRAGGING_CLASS);
    const viewport = readViewport(doc);
    if (viewport.width <= 0 || viewport.height <= 0) return;
    const snapped = snapToEdge(
      { left: drag.lastLeft, top: drag.lastTop, width: drag.width, height: drag.height },
      viewport,
      VIEWPORT_MARGIN_PX
    );
    applyPosition(button, snapped.left, snapped.top);
    const ratios = positionToRatios(
      { left: snapped.left, top: snapped.top, width: drag.width, height: drag.height },
      viewport,
      VIEWPORT_MARGIN_PX
    );
    state.ratios = ratios;
    saveStoredRatios(doc, ratios);
  };

  state.resizeListener = () => {
    if (!state.ratios) return;
    applyRatios(doc, state, state.ratios);
  };

  // Auxiliary event listeners: hide/show immediately when App events fire,
  // but DOM presence in syncVisibility() remains the authoritative source.
  state.panelOpenListener = () => {
    state.openPanels += 1;
    state.hidden = true;
    addClass(button, FLOATING_HIDDEN_CLASS);
  };

  state.panelCloseListener = () => {
    state.openPanels = Math.max(0, state.openPanels - 1);
    syncVisibility(doc, state);
  };

  button.addEventListener("click", state.listener);
  button.addEventListener("pointerdown", state.pointerDownListener);

  doc.body?.appendChild(button);
  states.set(doc as unknown as object, state);

  docOn(doc, "resize", state.resizeListener);
  docOn(doc, "orientationchange", state.resizeListener);
  docOn(doc, FLOATING_PANEL_OPEN_EVENT, state.panelOpenListener);
  docOn(doc, FLOATING_PANEL_CLOSE_EVENT, state.panelCloseListener);

  // Restore a previous drag position (clamped to the current viewport).
  const restored = loadStoredRatios(doc);
  if (restored) {
    state.ratios = restored;
    applyRatios(doc, state, restored);
  }

  // Initial visibility sync in case a panel is already open during mount.
  syncVisibility(doc, state);

  const ensureMounted = () => {
    if (!states.has(doc as unknown as object)) return;
    ensureStyle(doc);
    const current = doc.getElementById(FLOATING_ENTRY_ID);
    if (!current) {
      doc.body?.appendChild(state.button);
    }
    syncVisibility(doc, state);
  };

  const runtime = getRuntime(doc);
  const ObserverCtor =
    runtime?.MutationObserver ??
    (typeof MutationObserver !== "undefined" ? MutationObserver : undefined);
  if (typeof ObserverCtor === "function") {
    try {
      const observer: ObserverLike = new ObserverCtor(() => {
        ensureMounted();
        syncVisibility(doc, state);
      });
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

/**
 * Clear the stored drag position and restore the default CSS position
 * (desktop bottom-right, mobile above Blinko's bottom navigation bar).
 * Used by the settings panel's "恢复悬浮按钮默认位置" button.
 */
export function resetFloatingPosition(doc?: Document): void {
  const target = doc ?? (typeof document !== "undefined" ? document : null);
  clearStoredRatios(target);
  const button = target?.getElementById(FLOATING_ENTRY_ID) ?? null;
  clearPositionStyle(button as HTMLElement | null);
  if (button) {
    removeClass(button as HTMLElement, FLOATING_DRAGGING_CLASS);
  }
  if (target) {
    const state = states.get(target as unknown as object);
    if (state) {
      state.ratios = null;
      if (state.drag) {
        state.drag = null;
      }
    }
  }
}

export function uninstallFloatingEntry(doc: Document) {
  const state = states.get(doc as unknown as object);
  if (state) {
    state.button.removeEventListener("click", state.listener);
    state.button.removeEventListener("pointerdown", state.pointerDownListener);
    docOff(doc, "pointermove", state.pointerMoveListener);
    docOff(doc, "pointerup", state.pointerUpListener);
    docOff(doc, "pointercancel", state.pointerUpListener);
    docOff(doc, "resize", state.resizeListener);
    docOff(doc, "orientationchange", state.resizeListener);
    docOff(doc, FLOATING_PANEL_OPEN_EVENT, state.panelOpenListener);
    docOff(doc, FLOATING_PANEL_CLOSE_EVENT, state.panelCloseListener);
    if (state.drag?.pointerId != null) {
      try {
        (state.button as any).releasePointerCapture?.(state.drag.pointerId);
      } catch {
        // ignore
      }
    }
    state.drag = null;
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
