import { describe, expect, test } from "bun:test";
import {
  FLOATING_ENTRY_CSS,
  FLOATING_ENTRY_ID,
  FLOATING_ENTRY_STYLE_ID,
  installFloatingEntry,
  uninstallFloatingEntry,
} from "../src/core/floating";

class FakeElement {
  id = "";
  tagName: string;
  textContent: string | null = null;
  innerHTML = "";
  className = "";
  attributes = new Map<string, string>();
  children: FakeElement[] = [];
  parentNode: FakeElement | null = null;
  listeners = new Map<string, Set<() => void>>();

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

  addEventListener(type: string, listener: () => void) {
    let set = this.listeners.get(type);
    if (!set) {
      set = new Set();
      this.listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: () => void) {
    this.listeners.get(type)?.delete(listener);
  }

  click() {
    for (const listener of [...(this.listeners.get("click") ?? [])]) listener();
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

  constructor() {
    this.documentElement = new FakeElement("html");
    this.documentElement.appendChild(this.head);
    this.documentElement.appendChild(this.body);
    const self = this;
    this.defaultView = {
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

function makeDoc() {
  return new FakeDocument() as unknown as Document & {
    head: FakeElement;
    body: FakeElement;
    documentElement: FakeElement;
    created: FakeElement[];
    observers: FakeMutationObserver[];
    intervals: Array<{ fn: () => void; ms: number; cleared: boolean }>;
    allById(id: string): FakeElement[];
    getElementById(id: string): FakeElement | null;
  };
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

    const button = doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement;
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

    const button = doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement;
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

    (doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement).click();
    expect(calls).toEqual(["second"]);

    cleanup1();
    expect(doc.allById(FLOATING_ENTRY_ID).length).toBe(0);
    expect(doc.allById(FLOATING_ENTRY_STYLE_ID).length).toBe(0);
    expect(() => cleanup2()).not.toThrow();
  });

  test("removed button is re-appended by observer and interval fallback", () => {
    const doc = makeDoc();
    const cleanup = installFloatingEntry(doc, () => undefined);
    const button = doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement;

    expect(doc.observers.length).toBe(1);
    expect(doc.observers[0].connected).toBe(true);
    expect(doc.intervals.length).toBe(1);
    expect(doc.intervals[0].ms).toBe(1500);

    // Simulate an SPA re-render removing the button, then the observer firing.
    button.remove();
    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    doc.observers[0].trigger();
    expect(doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement).toBe(button);
    expect(doc.body.children.filter((c) => c.id === FLOATING_ENTRY_ID).length).toBe(1);

    // Remove again and trigger via the interval fallback.
    button.remove();
    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    doc.intervals[0].fn();
    expect(doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement).toBe(button);
    expect(doc.allById(FLOATING_ENTRY_ID).length).toBe(1);

    cleanup();
  });

  test("cleanup removes button, style, listener, observer and interval", () => {
    const doc = makeDoc();
    let clicks = 0;
    const cleanup = installFloatingEntry(doc, () => {
      clicks += 1;
    });
    const button = doc.getElementById(FLOATING_ENTRY_ID) as unknown as FakeElement;

    cleanup();

    expect(doc.getElementById(FLOATING_ENTRY_ID)).toBeNull();
    expect(doc.getElementById(FLOATING_ENTRY_STYLE_ID)).toBeNull();
    expect(button.listeners.get("click")?.size ?? 0).toBe(0);
    expect(doc.observers[0].connected).toBe(false);
    expect(doc.observers[0].disconnected).toBe(true);
    expect(doc.intervals[0].cleared).toBe(true);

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
