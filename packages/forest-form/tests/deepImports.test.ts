import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { describe, expect, it } from "vitest";

/** The library's source folder. */
const src = path.join(import.meta.dirname, "../src");
/** Resolves packages as the library does. */
const require = createRequire(path.join(src, "index.ts"));

/** Package name and subpath of an import such as `pkg/lib/file`. */
const deepImport = /^((?:@[^/]+\/)?[^@./][^/]*)\/(.+)$/;

/**
 * Deep imports into packages, as `[file, specifier, package, subpath]`, from
 * every source file.
 */
const deepImports = fs
  .readdirSync(src, { recursive: true, encoding: "utf8" })
  .filter((file) => /\.tsx?$/.test(file))
  .flatMap((file) =>
    [
      ...fs
        .readFileSync(path.join(src, file), "utf8")
        .matchAll(/from "([^"]+)"/g),
    ]
      .map(([, specifier]) => [specifier, specifier.match(deepImport)] as const)
      .filter(([, match]) => match !== null)
      .map(([specifier, match]) => [file, specifier, match![1], match![2]])
  );

/**
 * Whether a package declares `exports`, which lets Node resolve subpaths
 * without a file extension.
 *
 * @param name - The package name.
 * @returns False when the package has no `exports` map, or isn't installed.
 */
function hasExportsMap(name: string): boolean {
  try {
    /** The package's manifest. */
    const manifest: { exports?: unknown } = require(`${name}/package.json`);
    return manifest.exports !== undefined;
  } catch {
    return true;
  }
}

describe("deep imports", () => {
  it("finds the deep imports", () => {
    expect(deepImports.length).toBeGreaterThan(0);
  });

  // Node's ESM loader doesn't add extensions, so `pkg/lib/file` only resolves
  // in consumers that bundle the library, e.g. with Vite's `ssr.noExternal`.
  it("add a file extension for packages without an exports map", () => {
    expect(
      deepImports
        .filter(
          ([, , name, subpath]) =>
            !hasExportsMap(name) && !/\.[cm]?js$/.test(subpath)
        )
        .map(([file, specifier]) => `${file}: ${specifier}`)
    ).toEqual([]);
  });
});
