import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom implements neither API; MUI and `useSize` need them.
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

/** No-op `ResizeObserver`; jsdom has no layout to observe. */
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

/**
 * jsdom has no canvas: its `getContext` returns null after logging "Not
 * implemented". This returns null quietly.
 *
 * @returns No context.
 */
HTMLCanvasElement.prototype.getContext = function getContext() {
  return null;
};

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});
