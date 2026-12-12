/**
 * @packageDocumentation
 *
 * The knip config the apps share, for finding unused files, exports and
 * dependencies. Export it from the app's `knip.ts`.
 */
import type { KnipConfig } from "knip";

/** Options of {@link forestKnip}. */
export interface ForestKnipOptions {
  /**
   * Entry files, added to those knip's plugins find (Vite, Vitest, ESLint,
   * React Router, Next, ...).
   *
   * @default []
   */
  entry?: string[];
  /**
   * The app's source files.
   *
   * @default ["{src,app}/**\/*.{ts,tsx}"]
   */
  project?: string[];
  /**
   * Files to leave out, added to {@link defaultIgnore}.
   *
   * @default []
   */
  ignore?: string[];
  /**
   * Dependencies knip can't see used, such as those only loaded by a tool's
   * config string.
   *
   * @default []
   */
  ignoreDependencies?: (string | RegExp)[];
}

/**
 * Files no app checks: generated code (e.g. gRPC clients in `gen/`) and the
 * forest-ui submodule under `imports/`, which is checked in its own repository.
 */
export const defaultIgnore = ["**/gen/**", "imports/**"];

/**
 * Builds the shared knip config.
 *
 * @param options - {@link ForestKnipOptions}
 * @returns The config to export from `knip.ts`.
 */
export default function forestKnip(
  options: ForestKnipOptions = {}
): KnipConfig {
  const {
    entry = [],
    project = ["{src,app}/**/*.{ts,tsx}"],
    ignore = [],
    ignoreDependencies = [],
  } = options;
  return {
    entry,
    project,
    ignore: [...defaultIgnore, ...ignore],
    ignoreDependencies,
    ignoreExportsUsedInFile: true,
  };
}
