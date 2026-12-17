import { describe, expect, test } from "bun:test";
import {
  DRAG_THRESHOLD_PX,
  FLOATING_DRAGGING_CLASS,
  FLOATING_ENTRY_CSS,
  FLOATING_ENTRY_ID,
  FLOATING_ENTRY_STYLE_ID,
  FLOATING_HIDDEN_CLASS,
  FLOATING_PANEL_CLOSE_EVENT,
  FLOATING_PANEL_OPEN_EVENT,
  FLOATING_POS_STORAGE_KEY,
  VIEWPORT_MARGIN_PX,
  clampRect,
  hasOpenPanel,
  installFloatingEntry,
  parseFloatingRatios,
  positionFromRatios,
  positionToRatios,
  resetFloatingPosition,
  snapToEdge,
  uninstallFloatingEntry,
} from "../src/core/floating";

class MemoryStorage {
  data = new Map<string, string>();
  constructor(initial: Record<string, string> = {}) {
    for (const [k, v] of Object.entries(initial)) this.data.set(k, v);
  }
  getItem(key: string) {
    return this.data.has(key) ? this.data.get(key)! : null;
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
}

class FakeClassList {
  constructor(private readonly owner: FakeElement) {}
  private parts(): string[] {
    return this.owner.className.split(/\s+/).filter(Boolean);
  }
  add(cls: string) {
    const parts = this.parts();
    if (!parts.includes(cls)) {
      parts.push(cls);
      this.owner.className = parts.join(" ");
    }
  }
  remove(cls: string) {
    this.owner.className = this.parts().filter((p) => p !== cls).join(" ");
  }
  contains(cls: string) {
    return this.parts().includes(cls);
  }
}

class FakeElement {
  id = "";
  tagName: string;
  textContent: string | null = null;
  innerHTML = "";
  className = "";
  classList = new FakeClassList(this);
  style: Record<string, string> = {};
  attributes = new Map<string, string>();
  children: FakeElement[] = [];
  parentNode: FakeElement | null = null;
  listeners = new Map<string, Set<(event?: any) => void>>();
  rect = { left: 0, top: 0, width: 100, height: 44 };
  capturedPointerId: number | null = null;

  constructor(tagName: string) {
    this.tagName = tagName.toUpperCase();
  }

  setAttribute(name: string, value: string) {
    this.attributes.set(name, value);
    if (name === "id") this.id = value;
  }

  getAttribute(name: string) {
    return this.attributes.get(name) ?? null;
  }

  appendChild(child: FakeElement) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  removeChild(child: FakeElement) {
    const idx = this.children.indexOf(child);
    if (idx >= 0) this.children.splice(idx, 1);
    child.parentNode = null;
    return child;
  }

  remove() {
    this.parentNode?.removeChild(this);
  }

  contains(node: FakeElement): boolean {
    if (node === this) return true;
    return this.children.some((child) => child.contains(node));
  }

  addEventListener(type: string, listener: (event?: any) => void) {
    let set = this.listeners.get(type);
    if (!set) {
      set = new Set();
      this.listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: (event?: any) => void) {
    this.listeners.get(type)?.delete(listener);
  }

  dispatchEvent(event: any) {
    const type = typeof event === "string" ? event : event?.type;
    const payload =
      typeof event === "string" ? { type, preventDefault() {}, stopPropagation() {} } : event;
    for (const listener of [...(this.listeners.get(type) ?? [])]) listener(payload);
    return true;
  }

  click() {
    const event = {
      type: "click",
      preventDefault() {},
      stopPropagation() {},
    };
    for (const listener of [...(this.listeners.get("click") ?? [])]) listener(event);
  }

  setPointerCapture(pointerId: number) {
    this.capturedPointerId = pointerId;
  }

  releasePointerCapture(pointerId: number) {
    if (this.capturedPointerId === pointerId) this.capturedPointerId = null;
  }

  getBoundingClientRect() {
    const parse = (value: string | undefined, fallback: number) => {
      if (!value || value === "auto") return fallback;
      const n = parseFloat(value);
      return Number.isFinite(n) ? n : fallback;
    };
    return {
      left: parse(this.style.left, this.rect.left),
      top: parse(this.style.top, this.rect.top),
      width: this.rect.width,
      height: this.rect.height,
      right: 0,
      bottom: 0,
    };
  }
}

class FakeDocument {
  head = new FakeElement("head");
  body = new FakeElement("body");
  documentElement: FakeElement;
  defaultView: any;
  created: FakeElement[] = [];
  observers: FakeMutationObserver[] = [];
  intervals: Array<{ fn: () => void; ms: number; cleared: boolean }> = [];
  listeners = new Map<string, Set<(event?: any) => void>>();

  constructor(viewport: { width?: number; height?: number; storage?: Record<string, string> } = {}) {
    this.documentElement = new FakeElement("html");
    this.documentElement.appendChild(this.head);
    this.documentElement.appendChild(this.body);
    const self = this;
    const localStorage = new MemoryStorage(viewport.storage ?? {});
    this.defaultView = {
      innerWidth: viewport.width ?? 1000,
      innerHeight: viewport.height ?? 800,
      localStorage,
      MutationObserver: class extends FakeMutationObserver {
        constructor(cb: () => void) {
          super(cb);
          self.observers.push(this);
        }
      },
      setInterval: (fn: () => void, ms: number) => {
        self.intervals.push({ fn, ms, cleared: false });
        return self.intervals.length;
      },
      clearInterval: (id: number) => {
        const entry = self.intervals[id - 1];
        if (entry) entry.cleared = true;
      },
    };
  }

  createElement(tag: string): FakeElement {
    const el = new FakeElement(tag);
    this.created.push(el);
    return el;
  }

  addEventListener(type: string, listener: (event?: any) => void) {
    let set = this.listeners.get(type);
    if (!set) {
      set = new Set();
      this.listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: (event?: any) => void) {
    this.listeners.get(type)?.delete(listener);
  }

  dispatchEvent(event: any) {
    const type = typeof event === "string" ? event : event?.type;
    const payload =
      typeof event === "string"
        ? { type, preventDefault() {}, stopPropagation() {} }
        : event;
    for (const listener of [...(this.listeners.get(type) ?? [])]) listener(payload);
    return true;
  }

  getElementById(id: string): FakeElement | null {
    const walk = (node: FakeElement): FakeElement | null => {
      if (node.id === id) return node;
      for (const child of node.children) {
        const found = walk(child);
        if (found) return found;
      }
      return null;
    };
    return walk(this.documentElement);
  }

  querySelector(selector: string): FakeElement | null {
    const classes = selector
      .split(",")
      .map((part) => part.trim())
      .filter((part) => part.startsWith("."))
      .map((part) => part.slice(1));
    if (classes.length === 0) return null;
    const walk = (node: FakeElement): FakeElement | null => {
      if (classes.some((cls) => node.classList.contains(cls))) return node;
      for (const child of node.children) {
        const found = walk(child);
        if (found) return found;
      }
      return null;
    };
    return walk(this.documentElement);
  }

  allById(id: string): FakeElement[] {
    const out: FakeElement[] = [];
    const walk = (node: FakeElement) => {
      if (node.id === id) out.push(node);
      for (const child of node.children) walk(child);
    };
    walk(this.documentElement);
    return out;
  }
}

class FakeMutationObserver {
  connected = false;
  disconnected = false;
  constructor(private readonly cb: () => void) {}
  observe() {
    this.connected = true;
  }
  disconnect() {
    this.connected = false;
    this.disconnected = true;
  }
  trigger() {
    this.cb();
  }
}

type FakeDoc = Document & {
  head: FakeElement;
  body: FakeElement;
  documentElement: FakeElement;
  defaultView: any;
  created: FakeElement[];
  observers: FakeMutationObserver[];
  intervals: Array<{ fn: () => void; ms: number; cleared: boolean }>;
  listeners: Map<string, Set<(event?: any) => void>>;
  allById(id: string): FakeElement[];
  getElementById(id: string): FakeElement | null;
  dispatchEvent(event: any): boolean;
};

function makeDoc(opts: { width?: number; height?: number; storage?: Record<string, string> } = {}) {
  return new FakeDocument(opts) as unknown as FakeDoc;
}

function getButton(doc: FakeDoc): FakeElement {
  return doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement;
}

function pointer(type: string, props: Record<string, unknown> = {}) {
  return {
    type,
    isPrimary: true,
    button: 0,
    pointerId: 1,
    clientX: 0,
    clientY: 0,
    preventDefault() {},
    stopPropagation() {},
    ...props,
  };
}

function storedRatios(doc: FakeDoc) {
  const raw = doc.defaultView.localStorage.getItem(FLOATING_POS_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

describe("floating entry", () => {
  test("mounts a fixed button and injects scoped style once", () => {
    const doc = makeDoc();
    const cleanup = installFloatingEntry(doc, () => undefined);

    const style = doc.getElementById(FLOATING_ENTRY_STYLE_ID)!;
    expect(style).toBeTruthy();
    expect(style.tagName).toBe("STYLE");
    expect(style.parentNode).toBe(doc.head);
    expect(style.textContent).toBe(FLOATING_ENTRY_CSS);
    expect(FLOATING_ENTRY_CSS).toContain("position: fixed");
    expect(FLOATING_ENTRY_CSS).toContain("z-index: 9999");
    expect(FLOATING_ENTRY_CSS).toContain("min-height: 44px");
    expect(FLOATING_ENTRY_CSS).toContain("touch-action: none");
    expect(FLOATING_ENTRY_CSS).toContain("cursor: grab");
    expect(FLOATING_ENTRY_CSS).toContain(`.${FLOATING_DRAGGING_CLASS}`);
    expect(FLOATING_ENTRY_CSS).toContain(`.${FLOATING_HIDDEN_CLASS}`);
    expect(FLOATING_ENTRY_CSS).toContain("@media (max-width: 768px)");
    expect(FLOATING_ENTRY_CSS).toContain("bottom: calc(80px + env(safe-area-inset-bottom, 0px))");

    const button = getButton(doc);
    expect(button).toBeTruthy();
    expect(button.tagName).toBe("BUTTON");
    expect(button.parentNode).toBe(doc.body);
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("aria-label")).toBe("每日留痕");
    expect(button.innerHTML).toContain("每日留痕");
    expect(button.innerHTML).toContain("<svg");

    cleanup();
  });

  test("click invokes the open-panel callback", () => {
    const doc = makeDoc();
    let clicks = 0;
    const cleanup = installFloatingEntry(doc, () => {
      clicks += 1;
    });

    const button = getButton(doc);
    button.click();
    expect(clicks).toBe(1);
    button.click();
    expect(clicks).toBe(2);
    expect(button.listeners.get("click")?.size).toBe(1);

    cleanup();
  });

  test("repeated install does not duplicate button or style and refreshes callback", () => {
    const doc = makeDoc();
    const calls: string[] = [];
    const cleanup1 = installFloatingEntry(doc, () => calls.push("first"));
    const cleanup2 = installFloatingEntry(doc, () => calls.push("second"));

    expect(doc.allById(FLOATING_ENTRY_ID).length).toBe(1);
    expect(doc.allById(FLOATING_ENTRY_STYLE_ID).length).toBe(1);

    getButton(doc).click();
    expect(calls).toEqual(["second"]);

    cleanup1();
    expect(doc.allById(FLOATING_ENTRY_ID).length).toBe(0);
    expect(doc.allById(FLOATING_ENTRY_STYLE_ID).length).toBe(0);
    expect(() => cleanup2()).not.toThrow();
  });

  test("removed button is re-appended by observer and interval fallback", () => {
    const doc = makeDoc();
    const cleanup = installFloatingEntry(doc, () => undefined);
    const button = getButton(doc);

    expect(doc.observers.length).toBe(1);
    expect(doc.observers[0].connected).toBe(true);
    expect(doc.intervals.length).toBe(1);
    expect(doc.intervals[0].ms).toBe(1500);

    // Simulate an SPA re-render removing the button, then the observer firing.
    button.remove();
    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    doc.observers[0].trigger();
    expect(getButton(doc)).toBe(button);
    expect(doc.body.children.filter((c) => c.id === FLOATING_ENTRY_ID).length).toBe(1);

    // Remove again and trigger via the interval fallback.
    button.remove();
    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    doc.intervals[0].fn();
    expect(getButton(doc)).toBe(button);
    expect(doc.allById(FLOATING_ENTRY_ID).length).toBe(1);

    cleanup();
  });

  test("cleanup removes button, style, listener, observer and interval", () => {
    const doc = makeDoc();
    let clicks = 0;
    const cleanup = installFloatingEntry(doc, () => {
      clicks += 1;
    });
    const button = getButton(doc);

    cleanup();

    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    expect(doc.getElementById(FLOATING_ENTRY_STYLE_ID)).toBeNull();
    expect(button.listeners.get("click")?.size ?? 0).toBe(0);
    expect(button.listeners.get("pointerdown")?.size ?? 0).toBe(0);
    expect(doc.observers[0].connected).toBe(false);
    expect(doc.observers[0].disconnected).toBe(true);
    expect(doc.intervals[0].cleared).toBe(true);
    expect(doc.listeners.get("resize")?.size ?? 0).toBe(0);
    expect(doc.listeners.get(FLOATING_PANEL_OPEN_EVENT)?.size ?? 0).toBe(0);

    button.click();
    expect(clicks).toBe(0);
    // Observer/interval firing after cleanup must not re-mount the button.
    doc.observers[0].trigger();
    doc.intervals[0].fn();
    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
  });

  test("uninstallFloatingEntry is idempotent", () => {
    const doc = makeDoc();
    installFloatingEntry(doc, () => undefined);
    uninstallFloatingEntry(doc);
    expect(() => uninstallFloatingEntry(doc)).not.toThrow();
    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    expect(doc.getElementById(FLOATING_ENTRY_STYLE_ID)).toBeNull();
  });
});

describe("floating position pure helpers", () => {
  test("clampRect keeps the element inside margins and pins when oversized", () => {
    const viewport = { width: 1000, height: 800 };
    expect(clampRect({ left: -50, top: -50, width: 100, height: 44 }, viewport)).toEqual({
      left: 8,
      top: 8,
      width: 100,
      height: 44,
    });
    expect(clampRect({ left: 2000, top: 2000, width: 100, height: 44 }, viewport)).toEqual({
      left: 892,
      top: 748,
      width: 100,
      height: 44,
    });
    expect(clampRect({ left: 100, top: 100, width: 100, height: 44 }, viewport)).toEqual({
      left: 100,
      top: 100,
      width: 100,
      height: 44,
    });
    expect(clampRect({ left: 50, top: 50, width: 200, height: 44 }, { width: 100, height: 100 })).toEqual({
      left: 8,
      top: 48,
      width: 200,
      height: 44,
    });
    expect(clampRect({ left: 10, top: 10, width: 50, height: 20 }, viewport, 20)).toBeTruthy();
    expect(clampRect({ left: 0, top: 0, width: 50, height: 20 }, viewport, 20).left).toBe(20);
    expect(VIEWPORT_MARGIN_PX).toBe(8);
  });

  test("snapToEdge picks nearest horizontal edge and preserves clamped y", () => {
    const viewport = { width: 1000, height: 800 };
    const left = snapToEdge({ left: 300, top: 200, width: 100, height: 44 }, viewport);
    expect(left).toEqual({ left: 8, top: 200, edge: "left" });
    const right = snapToEdge({ left: 700, top: 900, width: 100, height: 44 }, viewport);
    expect(right).toEqual({ left: 892, top: 748, edge: "right" });
    // Exactly at the center: centerX <= width/2 snaps left.
    expect(snapToEdge({ left: 450, top: 10, width: 100, height: 44 }, viewport).edge).toBe("left");
  });

  test("ratios round-trip and clamp on new viewports", () => {
    const viewport = { width: 1000, height: 800 };
    const rect = { left: 892, top: 300, width: 100, height: 44 };
    const ratios = positionToRatios(rect, viewport);
    expect(ratios.xRatio).toBeCloseTo(1, 6);
    expect(ratios.yRatio).toBeCloseTo((300 - 8) / (800 - 44 - 16), 6);
    const restored = positionFromRatios(ratios, { width: 100, height: 44 }, viewport);
    expect(restored.left).toBeCloseTo(892, 6);
    expect(restored.top).toBeCloseTo(300, 6);

    const narrow = positionFromRatios(ratios, { width: 100, height: 44 }, { width: 360, height: 640 });
    expect(narrow.left).toBe(252);
    expect(narrow.top).toBeGreaterThanOrEqual(8);
    expect(narrow.top).toBeLessThanOrEqual(640 - 8 - 44);

    const tiny = positionFromRatios(ratios, { width: 100, height: 44 }, { width: 100, height: 100 });
    expect(tiny.left).toBe(8);
    expect(tiny.top).toBeGreaterThanOrEqual(8);
    expect(tiny.top).toBeLessThanOrEqual(100 - 8 - 44);
  });

  test("parseFloatingRatios validates and clamps stored values", () => {
    expect(parseFloatingRatios('{"xRatio":0.5,"yRatio":2}')).toEqual({ xRatio: 0.5, yRatio: 1 });
    expect(parseFloatingRatios({ xRatio: -1, yRatio: 0.25 })).toEqual({ xRatio: 0, yRatio: 0.25 });
    expect(parseFloatingRatios("not json")).toBeNull();
    expect(parseFloatingRatios({ xRatio: "nan" })).toBeNull();
    expect(parseFloatingRatios(null)).toBeNull();
    expect(parseFloatingRatios([])).toBeNull();
  });
});

describe("floating entry dragging", () => {
  function setup(opts: { width?: number; height?: number; storage?: Record<string, string> } = {}) {
    const doc = makeDoc(opts);
    let clicks = 0;
    const cleanup = installFloatingEntry(doc, () => {
      clicks += 1;
    });
    const button = getButton(doc);
    button.rect = { left: 880, top: 700, width: 100, height: 44 };
    return { doc, button, cleanup, getClicks: () => clicks };
  }

  test("drag beyond threshold moves, clamps, snaps to nearest edge, persists ratios and suppresses one click", () => {
    const { doc, button, cleanup, getClicks } = setup();

    button.dispatchEvent(pointer("pointerdown", { clientX: 950, clientY: 750 }));
    expect(button.capturedPointerId).toBe(1);

    doc.dispatchEvent(pointer("pointermove", { clientX: 450, clientY: 350 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(true);
    // startLeft 880 + (-500) = 380; startTop 700 + (-400) = 300
    expect(button.style.left).toBe("380px");
    expect(button.style.top).toBe("300px");
    expect(button.style.right).toBe("auto");
    expect(button.style.bottom).toBe("auto");

    doc.dispatchEvent(pointer("pointerup", { clientX: 450, clientY: 350 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(false);
    expect(button.capturedPointerId).toBeNull();
    // center x = 380 + 50 = 430 <= 500 -> snaps left edge (margin 8), keeps y.
    expect(button.style.left).toBe("8px");
    expect(button.style.top).toBe("300px");

    const saved = storedRatios(doc);
    expect(saved.xRatio).toBeCloseTo(0, 6);
    expect(saved.yRatio).toBeCloseTo((300 - 8) / (800 - 44 - 16), 6);

    // The synthetic click after a drag is suppressed once.
    button.click();
    expect(getClicks()).toBe(0);
    button.click();
    expect(getClicks()).toBe(1);

    cleanup();
  });

  test("movement below threshold is treated as a normal click", () => {
    const { doc, button, cleanup, getClicks } = setup();
    expect(DRAG_THRESHOLD_PX).toBe(5);
    button.dispatchEvent(pointer("pointerdown", { clientX: 950, clientY: 750 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 953, clientY: 753 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(false);
    expect(button.style.left ?? "").toBe("");
    doc.dispatchEvent(pointer("pointerup", { clientX: 953, clientY: 753 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(false);
    expect(storedRatios(doc)).toBeNull();
    button.click();
    expect(getClicks()).toBe(1);
    cleanup();
  });

  test("threshold boundary distance >= 5 starts dragging", () => {
    const { doc, button, cleanup } = setup();
    button.dispatchEvent(pointer("pointerdown", { clientX: 100, clientY: 100 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 103, clientY: 104 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(true);
    expect(button.style.left).toBe("883px");
    cleanup();
  });

  test("boundary clamp keeps button inside viewport with 8px margin during drag and after snap", () => {
    const { doc, button, cleanup } = setup();
    button.dispatchEvent(pointer("pointerdown", { clientX: 900, clientY: 700 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 2000, clientY: 2000 }));
    expect(button.style.left).toBe("892px");
    expect(button.style.top).toBe("748px");
    doc.dispatchEvent(pointer("pointerup", { clientX: 2000, clientY: 2000 }));
    expect(button.style.left).toBe("892px");
    expect(button.style.top).toBe("748px");

    // Drag far top-left clamps to margin.
    button.dispatchEvent(pointer("pointerdown", { clientX: 900, clientY: 700 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: -3000, clientY: -3000 }));
    expect(button.style.left).toBe("8px");
    expect(button.style.top).toBe("8px");
    doc.dispatchEvent(pointer("pointerup", { clientX: -3000, clientY: -3000 }));
    expect(button.style.left).toBe("8px");
    expect(button.style.top).toBe("8px");
    cleanup();
  });

  test("ignores non-primary pointers and secondary pointer ids", () => {
    const { doc, button, cleanup } = setup();
    // Non-primary pointerdown is ignored.
    button.dispatchEvent(pointer("pointerdown", { isPrimary: false, clientX: 900, clientY: 700 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 100, clientY: 100 }));
    expect(button.style.left ?? "").toBe("");
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(false);

    // Right-button pointerdown is ignored.
    button.dispatchEvent(pointer("pointerdown", { button: 2, clientX: 900, clientY: 700 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 100, clientY: 100 }));
    expect(button.style.left ?? "").toBe("");

    // Active pointer id 1; events from pointer id 2 are ignored.
    button.dispatchEvent(pointer("pointerdown", { pointerId: 1, clientX: 950, clientY: 750 }));
    doc.dispatchEvent(pointer("pointermove", { pointerId: 2, clientX: 100, clientY: 100 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(false);
    expect(button.style.left ?? "").toBe("");
    doc.dispatchEvent(pointer("pointerup", { pointerId: 2 }));
    expect(button.capturedPointerId).toBe(1);
    doc.dispatchEvent(pointer("pointerup", { pointerId: 1 }));
    expect(button.capturedPointerId).toBeNull();
    cleanup();
  });

  test("restores saved ratios on install and clamps on smaller viewports", () => {
    const storage = {
      [FLOATING_POS_STORAGE_KEY]: JSON.stringify({ xRatio: 1, yRatio: 0.5 }),
    };
    const doc = makeDoc({ width: 360, height: 640, storage });
    const cleanup = installFloatingEntry(doc, () => undefined);
    const button = getButton(doc);
    button.rect = { left: 0, top: 0, width: 100, height: 44 };
    // Re-install with a known button size mock: cleanup + fresh install after
    // setting rect on created elements is easier via a custom doc factory; but
    // the default button size fallback is 96x44 in readRect. Verify clamped.
    const left = parseFloat(button.style.left);
    const top = parseFloat(button.style.top);
    expect(Number.isFinite(left)).toBe(true);
    expect(Number.isFinite(top)).toBe(true);
    expect(left).toBeGreaterThanOrEqual(8);
    expect(left).toBeLessThanOrEqual(360 - 8 - 44);
    expect(top).toBeGreaterThanOrEqual(8);
    expect(top).toBeLessThanOrEqual(640 - 8 - 44);
    cleanup();
  });

  test("restores exact ratio position for a 96x44 fallback size and survives reinstall", () => {
    const storage = {
      [FLOATING_POS_STORAGE_KEY]: JSON.stringify({ xRatio: 1, yRatio: 0.5 }),
    };
    const doc = makeDoc({ width: 500, height: 500, storage });
    const cleanup = installFloatingEntry(doc, () => undefined);
    const button = getButton(doc);
    // readRect uses getBoundingClientRect / offsetWidth fallback: FakeElement rect is 100x44.
    expect(button.style.left).toBe("392px");
    expect(button.style.top).toBe("228px");

    // Drag to persist, then uninstall must keep the localStorage memory.
    button.rect = { left: 392, top: 228, width: 100, height: 44 };
    button.dispatchEvent(pointer("pointerdown", { clientX: 400, clientY: 240 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 150, clientY: 240 }));
    doc.dispatchEvent(pointer("pointerup", { clientX: 150, clientY: 240 }));
    const saved = doc.defaultView.localStorage.getItem(FLOATING_POS_STORAGE_KEY);
    expect(saved).toBeTruthy();
    cleanup();
    expect(doc.defaultView.localStorage.getItem(FLOATING_POS_STORAGE_KEY)).toBe(saved);
  });

  test("resize and orientationchange re-clamp using stored ratios", () => {
    const doc = makeDoc({ width: 1000, height: 800 });
    const cleanup = installFloatingEntry(doc, () => undefined);
    const button = getButton(doc);
    button.rect = { left: 880, top: 700, width: 100, height: 44 };

    // Drag to the right edge (left=460, center=510 > 500) and y ratio ~0.3946.
    button.dispatchEvent(pointer("pointerdown", { clientX: 950, clientY: 750 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 530, clientY: 350 }));
    doc.dispatchEvent(pointer("pointerup", { clientX: 530, clientY: 350 }));
    expect(button.style.left).toBe("892px");

    // Shrink viewport: right edge stays right, y is remapped and clamped.
    doc.defaultView.innerWidth = 400;
    doc.defaultView.innerHeight = 300;
    doc.dispatchEvent({ type: "resize" });
    expect(button.style.left).toBe("292px");
    const top = parseFloat(button.style.top);
    expect(top).toBeGreaterThanOrEqual(8);
    expect(top).toBeLessThanOrEqual(300 - 8 - 44);

    doc.defaultView.innerWidth = 320;
    doc.defaultView.innerHeight = 200;
    doc.dispatchEvent({ type: "orientationchange" });
    expect(button.style.left).toBe("212px");
    const top2 = parseFloat(button.style.top);
    expect(top2).toBeGreaterThanOrEqual(8);
    expect(top2).toBeLessThanOrEqual(200 - 8 - 44);
    cleanup();
  });

  test("panel DOM presence hides the button and DOM removal restores it even without close events", () => {
    const doc = makeDoc();
    let clicks = 0;
    const cleanup = installFloatingEntry(doc, () => {
      clicks += 1;
    });
    const button = getButton(doc);

    // Simulate showDialog mounting a Preact subtree (.dt-root) without any
    // dt-panel-open event at all.
    const panel = new FakeElement("div");
    panel.className = "dt-root";
    doc.body.appendChild(panel);
    expect(hasOpenPanel(doc)).toBe(true);
    doc.observers[0].trigger();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);
    // Hidden button ignores clicks.
    button.click();
    expect(clicks).toBe(0);

    // Blinko showDialog clears the container innerHTML on close: panel removed,
    // no dt-panel-close event, no Preact unmount cleanup. Observer must restore.
    panel.remove();
    expect(hasOpenPanel(doc)).toBe(false);
    doc.observers[0].trigger();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);
    expect(getButton(doc)).toBe(button);
    button.click();
    expect(clicks).toBe(1);
    cleanup();
  });

  test("DOM removal also recovers via interval fallback and before pointer/click handling", () => {
    const doc = makeDoc();
    let clicks = 0;
    const cleanup = installFloatingEntry(doc, () => {
      clicks += 1;
    });
    const button = getButton(doc);
    const panel = new FakeElement("div");
    panel.className = "dt-overlay";
    doc.body.appendChild(panel);
    doc.intervals[0].fn();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);

    // Remove DOM without triggering observer: interval restores.
    panel.remove();
    doc.intervals[0].fn();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);

    // Hide again, remove DOM, and click directly before observer/interval run:
    // click listener syncs visibility first and opens the panel.
    const panel2 = new FakeElement("div");
    panel2.className = "dt-root";
    doc.body.appendChild(panel2);
    doc.observers[0].trigger();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);
    panel2.remove();
    button.click();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);
    expect(clicks).toBe(1);
    cleanup();
  });

  test("panel hide/show keeps drag position style and hidden button stays mounted", () => {
    const { doc, button, cleanup } = setup();
    button.dispatchEvent(pointer("pointerdown", { clientX: 950, clientY: 750 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 530, clientY: 350 }));
    doc.dispatchEvent(pointer("pointerup", { clientX: 530, clientY: 350 }));
    expect(button.style.left).toBe("892px");
    expect(button.style.top).toBe("300px");

    const panel = new FakeElement("div");
    panel.className = "dt-root";
    doc.body.appendChild(panel);
    doc.observers[0].trigger();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);
    expect(button.parentNode).toBe(doc.body);
    // Hide/re-mount cycle preserves hidden class while panel is open.
    button.remove();
    doc.observers[0].trigger();
    expect(getButton(doc)).toBe(button);
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);

    panel.remove();
    doc.observers[0].trigger();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);
    // Inline dragged position is preserved across hide/show.
    expect(button.style.left).toBe("892px");
    expect(button.style.top).toBe("300px");
    expect(storedRatios(doc)).toBeTruthy();

    // Dragging still works after close/restore.
    button.dispatchEvent(pointer("pointerdown", { clientX: 950, clientY: 750 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 450, clientY: 350 }));
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(true);
    expect(button.style.left).toBe("392px");
    doc.dispatchEvent(pointer("pointerup", { clientX: 450, clientY: 350 }));
    expect(button.style.left).toBe("8px");
    cleanup();
  });

  test("panel events work as auxiliary while DOM presence remains authoritative", () => {
    const doc = makeDoc();
    const cleanup = installFloatingEntry(doc, () => undefined);
    const button = getButton(doc);

    const panel = new FakeElement("div");
    panel.className = "dt-root";
    doc.body.appendChild(panel);
    doc.dispatchEvent({ type: FLOATING_PANEL_OPEN_EVENT });
    doc.dispatchEvent({ type: FLOATING_PANEL_CLOSE_EVENT });
    // DOM still contains the panel -> stays hidden despite close event.
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);

    panel.remove();
    doc.dispatchEvent({ type: FLOATING_PANEL_CLOSE_EVENT });
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);

    // Stale open event without panel DOM cannot keep it hidden after sync.
    doc.dispatchEvent({ type: FLOATING_PANEL_OPEN_EVENT });
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);
    button.click();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);

    // Event open also hides immediately when used as auxiliary.
    const panel2 = new FakeElement("div");
    panel2.className = "dt-root";
    doc.body.appendChild(panel2);
    doc.dispatchEvent({ type: FLOATING_PANEL_OPEN_EVENT });
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(true);
    panel2.remove();
    doc.observers[0].trigger();
    expect(button.classList.contains(FLOATING_HIDDEN_CLASS)).toBe(false);
    cleanup();
  });

  test("resetFloatingPosition clears storage and inline position, restoring default CSS position", () => {
    const { doc, button, cleanup } = setup();
    button.dispatchEvent(pointer("pointerdown", { clientX: 950, clientY: 750 }));
    doc.dispatchEvent(pointer("pointermove", { clientX: 450, clientY: 350 }));
    doc.dispatchEvent(pointer("pointerup", { clientX: 450, clientY: 350 }));
    expect(storedRatios(doc)).toBeTruthy();
    expect(button.style.left).toBe("8px");

    resetFloatingPosition(doc);
    expect(doc.defaultView.localStorage.getItem(FLOATING_POS_STORAGE_KEY)).toBeNull();
    expect(button.style.left).toBe("");
    expect(button.style.top).toBe("");
    expect(button.style.right).toBe("");
    expect(button.style.bottom).toBe("");
    expect(button.classList.contains(FLOATING_DRAGGING_CLASS)).toBe(false);

    // Resize after reset must not re-apply a stale inline position.
    doc.defaultView.innerWidth = 500;
    doc.dispatchEvent({ type: "resize" });
    expect(button.style.left).toBe("");
    cleanup();
  });
});
