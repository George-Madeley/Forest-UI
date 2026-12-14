import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, posix, relative, resolve } from "node:path";

import react from "@vitejs/plugin-react";
import { glob } from "glob";
import preserveDirectives from "rollup-preserve-directives";
import { defineConfig, type UserConfig } from "vite";
import dts from "vite-plugin-dts";

/** Source files that aren't build entries. */
const nonEntries = [
  "src/**/*.test.ts",
  "src/**/*.test.tsx",
  "src/**/*.stories.tsx",
  "src/**/*.d.ts",
];

/** A module format and the extensions of its files. */
interface Format {
  /** Folder of the format's build, under `dist`. */
  dir: "esm" | "cjs";
  /** Extension of its JavaScript files. */
  js: ".mjs" | ".cjs";
  /** Extension of its declaration files. */
  dts: ".d.mts" | ".d.cts";
}

/** The formats the libraries ship. */
const formats: Format[] = [
  { dir: "esm", js: ".mjs", dts: ".d.mts" },
  { dir: "cjs", js: ".cjs", dts: ".d.cts" },
];

/**
 * Adds the format's extension to a relative import in a declaration file, so
 * TypeScript resolves it under `node16`/`nodenext` resolution.
 *
 * @param fromDir - Folder of the declaration file, in `dist/types`.
 * @param specifier - The import, e.g. `./Button`.
 * @param js - The format's JavaScript extension.
 * @returns The import with its extension, or as given when it isn't a
 * generated module (e.g. a JSON file).
 */
function withExtension(fromDir: string, specifier: string, js: string) {
  /** The imported path, without an extension. */
  const target = resolve(fromDir, specifier);
  if (existsSync(`${target}.d.ts`)) return `${specifier}${js}`;
  if (existsSync(join(target, "index.d.ts")))
    return `${specifier.replace(/\/$/, "")}/index${js}`;
  return specifier;
}

/**
 * Copies the hand-written declarations, such as the `*Overrides.d.ts` theme
 * augmentations, into `dist/types`, which vite-plugin-dts only fills with
 * those of compiled files. Then writes every `dist/types/*.d.ts` as a `.d.mts`
 * next to the ESM build and a `.d.cts` next to the CJS build, with extensions
 * on relative imports. Under `"type": "module"`, one `.d.ts` would be read as
 * ESM for `require` too, so CJS consumers would get the wrong types.
 * Declaration maps are copied along, at the same depth, so their source paths
 * still hold.
 *
 * @param root - The library's folder.
 */
function writeFormatDeclarations(root: string) {
  for (const file of glob.sync("src/**/*.d.ts", { cwd: root })) {
    /** The copy in `dist/types`. */
    const dest = join(root, "dist/types", relative("src", file));
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(join(root, file), dest);
  }
  for (const file of glob.sync("**/*.d.ts", {
    cwd: join(root, "dist/types"),
  })) {
    /** The declaration file. */
    const source = join(root, "dist/types", file);
    /** Its folder. */
    const fromDir = dirname(source);
    /** Its text. */
    const text = readFileSync(source, "utf8");
    /** Its declaration map, if any. */
    const map = existsSync(`${source}.map`)
      ? readFileSync(`${source}.map`, "utf8")
      : undefined;
    for (const { dir, js, dts: extension } of formats) {
      /** The file's path in the format's folder. */
      const dest = join(root, "dist", dir, file.replace(/\.d\.ts$/, extension));
      /** The file's name. */
      const name = posix.basename(dest);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(
        dest,
        text
          .replace(
            /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\bdeclare\s+module\s+)(["'])(\.\.?\/[^"']*)\2/g,
            (_, prefix: string, quote: string, specifier: string) =>
              `${prefix}${quote}${withExtension(fromDir, specifier, js)}${quote}`
          )
          .replace(
            /\/\/# sourceMappingURL=\S+/,
            `//# sourceMappingURL=${name}.map`
          )
      );
      if (map)
        writeFileSync(
          `${dest}.map`,
          JSON.stringify({ ...JSON.parse(map), file: name })
        );
    }
  }
}

/**
 * Builds the Vite config of a library: every source file is an entry, built
 * as ESM and CJS with declarations for each, and peer dependencies stay
 * external.
 *
 * @param root - The library's folder, i.e. `import.meta.dirname`.
 * @returns The Vite config.
 */
export default function libraryConfig(root: string): UserConfig {
  /** The library's package.json. */
  const packageJson = JSON.parse(
    readFileSync(join(root, "package.json"), "utf8")
  );
  /** Packages and package prefixes that stay external. */
  const external = [
    ...Object.keys(packageJson.peerDependencies ?? {}),
    "react/jsx-runtime",
    "react/jsx-dev-runtime",
    "@emotion",
    "@mui",
  ];
  /** Options shared by both outputs. */
  const output = {
    preserveModules: true,
    preserveModulesRoot: join(root, "src"),
    generatedCode: { symbols: true },
  };

  return defineConfig({
    root,
    plugins: [
      {
        // `emptyOutDir` only empties Rollup's folders, and every file left in
        // `dist/types` is shipped as a `.d.mts` and `.d.cts`.
        name: "forest:empty-types",
        configResolved: () =>
          rmSync(join(root, "dist/types"), { recursive: true, force: true }),
      },
      preserveDirectives(),
      react({ jsxRuntime: "automatic" }),
      dts({
        root,
        tsconfigPath: join(root, "tsconfig.app.json"),
        include: ["src/**/*"],
        exclude: nonEntries.filter((pattern) => !pattern.endsWith(".d.ts")),
        outDir: "dist/types",
        insertTypesEntry: true,
        compilerOptions: { declarationMap: true },
        afterBuild: () => writeFormatDeclarations(root),
      }),
    ],
    build: {
      lib: {
        entry: join(root, "src/index.ts"),
        name: packageJson.name,
      },
      rollupOptions: {
        external: (id) =>
          external.some((dep) => id === dep || id.startsWith(`${dep}/`)),
        input: Object.fromEntries(
          glob
            .sync("src/**/*.{ts,tsx}", { cwd: root, ignore: nonEntries })
            .map((file) => [
              relative("src", file).replace(/\.[^.]+$/, ""),
              join(root, file),
            ])
        ),
        output: [
          {
            ...output,
            format: "es",
            dir: join(root, "dist/esm"),
            entryFileNames: "[name].mjs",
          },
          {
            ...output,
            format: "cjs",
            dir: join(root, "dist/cjs"),
            entryFileNames: "[name].cjs",
            exports: "named",
          },
        ],
      },
      sourcemap: true,
      emptyOutDir: true,
      minify: false,
    },
  });
}
