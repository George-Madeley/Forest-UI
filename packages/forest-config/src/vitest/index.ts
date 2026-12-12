/**
 * @packageDocumentation
 *
 * The Vitest config the apps share: jsdom, the shared setup file, and tests
 * next to the source or in `tests/`. Merge it with the app's Vite config.
 */
import { fileURLToPath } from "node:url";

import type { ViteUserConfig } from "vitest/config";

/** Options of {@link forestVitest}. */
export interface ForestVitestOptions {
  /**
   * Test files.
   *
   * @default ["{src,app,tests}/**\/*.test.{ts,tsx}"]
   */
  include?: string[];
  /**
   * More setup files, run after the shared one.
   *
   * @default []
   */
  setupFiles?: string[];
}

/**
 * The shared setup file: jest-dom's matchers, jsdom stubs for `matchMedia`,
 * `ResizeObserver` and canvas, and cleanup after each test. Its extension
 * follows this file's, so it works from `dist` and from source.
 */
export const setupFile = fileURLToPath(
  new URL(
    `./setup.${import.meta.url.endsWith(".ts") ? "ts" : "js"}`,
    import.meta.url
  )
);

/**
 * Builds the shared Vitest config.
 *
 * @param options - {@link ForestVitestOptions}
 * @returns A config to pass to `mergeConfig` with the app's Vite config.
 */
export default function forestVitest(
  options: ForestVitestOptions = {}
): ViteUserConfig {
  const { include = ["{src,app,tests}/**/*.test.{ts,tsx}"], setupFiles = [] } =
    options;
  return {
    test: {
      environment: "jsdom",
      include,
      setupFiles: [setupFile, ...setupFiles],
      clearMocks: true,
      restoreMocks: true,
    },
  };
}
