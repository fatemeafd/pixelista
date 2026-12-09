
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readReloadScroll, saveReloadScroll } from "./reloadScroll";

const storageKey = "pixelista:reload-scroll";
const url = "http://localhost:4173/projects?q=react";
const entryKey = "project-entry";

let storage: Map<string, string>;
let navigationType: string;

function storeSavedPosition(overrides: Record<string, unknown> = {}) {
  storage.set(storageKey, JSON.stringify({
    url,
    key: entryKey,
    y: 1200,
    ...overrides,
  }));
}

beforeEach(() => {
  storage = new Map();
  navigationType = "reload";

  vi.stubGlobal("window", {
    location: { href: url },
    history: { state: { key: entryKey } },
    scrollY: 1200,
  });

  vi.stubGlobal("sessionStorage", {
    getItem: vi.fn((key: string) => storage.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => {
      storage.set(key, value);
    }),
  });

  vi.stubGlobal("performance", {
    getEntriesByType: vi.fn(() => [{ type: navigationType }]),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("saveReloadScroll", () => {
  it("saves the URL, history key and scroll position", () => {
    saveReloadScroll();

    expect(JSON.parse(storage.get(storageKey)!)).toEqual({
      url,
      key: entryKey,
      y: 1200,
    });
  });

  it("updates the saved position", () => {
    saveReloadScroll();
    window.scrollY = 2400;
    saveReloadScroll();

    expect(JSON.parse(storage.get(storageKey)!).y).toBe(2400);
  });

  it("handles unavailable storage", () => {
    vi.stubGlobal("sessionStorage", {
      setItem: () => { throw new Error("Storage unavailable"); },
    });

    expect(() => saveReloadScroll()).not.toThrow();
  });

  it("uses a default key when history state is missing", () => {
    vi.stubGlobal("window", {
      location: { href: url },
      history: { state: null },
      scrollY: 1200,
    });

    saveReloadScroll();

    expect(JSON.parse(storage.get(storageKey)!).key).toBe("default");
  });
});

describe("readReloadScroll", () => {
  it("returns a valid saved position on reload", () => {
    storeSavedPosition();
    expect(readReloadScroll()).toBe(1200);
  });

  it("preserves a saved position of zero", () => {
    storeSavedPosition({ y: 0 });
    expect(readReloadScroll()).toBe(0);
  });

  it("preserves fractional scroll positions", () => {
    storeSavedPosition({ y: 1200.5 });
    expect(readReloadScroll()).toBe(1200.5);
  });

  it("returns null when no position is saved", () => {
    expect(readReloadScroll()).toBeNull();
  });

  it("rejects a different URL", () => {
    storeSavedPosition({ url: "http://localhost:4173/team" });
    expect(readReloadScroll()).toBeNull();
  });

  it("rejects different search parameters", () => {
    storeSavedPosition({ url: "http://localhost:4173/projects?q=css" });
    expect(readReloadScroll()).toBeNull();
  });

  it("rejects a different history key", () => {
    storeSavedPosition({ key: "another-entry" });
    expect(readReloadScroll()).toBeNull();
  });

  it.each([-1, "1200", null, undefined, Infinity, NaN])(
    "rejects invalid scroll position %s",
    (y) => {
      storeSavedPosition({ y });
      expect(readReloadScroll()).toBeNull();
    },
  );

  it("ignores fresh navigation", () => {
    navigationType = "navigate";
    storeSavedPosition();
    expect(readReloadScroll()).toBeNull();
  });

  it("ignores browser back and forward navigation", () => {
    navigationType = "back_forward";
    storeSavedPosition();
    expect(readReloadScroll()).toBeNull();
  });

  it("handles malformed JSON", () => {
    storage.set(storageKey, "invalid-json");
    expect(readReloadScroll()).toBeNull();
  });

  it("handles unavailable storage", () => {
    vi.stubGlobal("sessionStorage", {
      getItem: () => { throw new Error("Storage unavailable"); },
    });

    expect(readReloadScroll()).toBeNull();
  });

  it("handles missing navigation timing information", () => {
    vi.stubGlobal("performance", {
      getEntriesByType: () => [],
    });

    storeSavedPosition();
    expect(readReloadScroll()).toBeNull();
  });
});
