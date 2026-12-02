import "@testing-library/jest-dom/vitest";
import "fake-indexeddb/auto";

import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom implements neither API; MUI needs them.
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

// Leaflet picks the SVG renderer only if `createSVGRect` exists, which jsdom
// lacks; its canvas fallback can't draw in jsdom. Runs before Leaflet loads.
/**
 * Stand-in for `SVGSVGElement.createSVGRect`.
 *
 * @returns An empty rectangle.
 */
function createSVGRect() {
  return new DOMRect();
}
SVGSVGElement.prototype.createSVGRect ??= createSVGRect;

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});
