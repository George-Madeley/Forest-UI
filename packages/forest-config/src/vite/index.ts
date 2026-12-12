/**
 * @packageDocumentation
 *
 * A Vite plugin with the setup the apps repeat: consuming the forest-ui
 * libraries from a submodule's source, one copy of React and MUI, a base path
 * and dev proxies from env variables, a checked env, `APP_VERSION`, and gzip
 * copies of the build.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { constants, gzipSync } from "node:zlib";

import {
  loadEnv,
  type Plugin,
  type ProxyOptions,
  searchForWorkspaceRoot,
  type UserConfig,
} from "vite";

import { formatIssues, type StandardSchema } from "./standardSchema.ts";

export * from "./standardSchema.ts";

/** A dev proxy's target: a URL, or an env variable holding one. */
export type ProxyTarget = string | { env: string; default?: string };

/** Options of {@link forestUi}. */
export interface ForestUiViteOptions {
  /**
   * Path of an forest-ui repo checkout (e.g. a submodule), relative to the Vite
   * root. `@forest/ui` and `@forest/geomap` then resolve to its sources, so changes
   * show without a build. Leave it out when they're installed from npm.
   */
  source?: string;
  /**
   * Resolve one copy of each of {@link dedupedPackages}, which a source
   * checkout would otherwise duplicate.
   *
   * @default true
   */
  dedupe?: boolean;
  /**
   * Env variable holding the app's base path, e.g. `VITE_PROXY_PATH`. Its
   * value must start and end with `/`; an unset variable leaves the base as
   * it is.
   */
  baseEnv?: string;
  /**
   * Dev server proxies by path, e.g.
   * `{ "/api": { env: "GRPC_PROXY_ADDRESS", default: "http://localhost:8080" } }`.
   */
  proxy?: Record<string, ProxyTarget>;
  /**
   * A Standard Schema (e.g. a zod object) the env variables must match; the
   * dev server and build stop with the issues otherwise.
   */
  env?: StandardSchema;
  /**
   * Define the global `APP_VERSION` as the version in this `package.json`
   * (relative to the Vite root); `true` uses the root's own. Declare it with
   * `"types": ["vite/client", "@forest/config/vite/client"]`.
   *
   * @default false
   */
  appVersion?: boolean | string;
  /**
   * Write a gzip copy (`.gz`) of every matching build file, for servers that
   * serve precompressed files; `true` matches scripts, styles, HTML, SVG,
   * JSON, icons, text and source maps.
   *
   * @default false
   */
  gzip?: boolean | RegExp;
}

/** Packages a source checkout would otherwise load twice. */
export const dedupedPackages = [
  "react",
  "react-dom",
  "react-router",
  "@emotion/cache",
  "@emotion/react",
  "@emotion/styled",
  "@mui/material",
  "@mui/system",
  "@tanstack/react-query",
  "notistack",
  "leaflet",
  "react-leaflet",
];

/** Build files gzipped by default. */
const gzipFiles = /\.(?:js|mjs|css|html|svg|json|ico|txt|map)$/;

/**
 * Lists the files under a folder.
 *
 * @param dir - Absolute folder.
 * @returns Absolute paths.
 */
function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? listFiles(join(dir, entry.name))
      : [join(dir, entry.name)]
  );
}

/**
 * Reads a base path from the env.
 *
 * @param env - The env variables.
 * @param name - The variable.
 * @returns The base, or `undefined` when the variable is unset.
 * @throws When it doesn't start and end with `/`.
 */
function readBase(env: Record<string, string>, name: string) {
  /** The variable's value. */
  const base = env[name];
  if (!base) return undefined;
  if (!base.startsWith("/") || !base.endsWith("/"))
    throw new Error(`${name} must start and end with "/", got "${base}".`);
  return base;
}

/**
 * Builds the dev proxies.
 *
 * @param env - The env variables.
 * @param proxy - The proxies, by path.
 * @returns Vite's proxy options.
 */
function readProxy(
  env: Record<string, string>,
  proxy: Record<string, ProxyTarget>
): Record<string, ProxyOptions> {
  return Object.fromEntries(
    Object.entries(proxy).flatMap(([path, target]) => {
      /** The proxy's URL. */
      const url =
        typeof target === "string"
          ? target
          : (env[target.env] ?? target.default);
      return url
        ? [
            [
              path,
              { target: url, changeOrigin: false, secure: false, ws: true },
            ],
          ]
        : [];
    })
  );
}

/**
 * The shared Vite setup, as a plugin to add beside the app's framework
 * plugin.
 *
 * @param options - {@link ForestUiViteOptions}
 * @returns The plugin.
 */
export default function forestUi(options: ForestUiViteOptions = {}): Plugin {
  const {
    source,
    dedupe = true,
    baseEnv,
    proxy = {},
    env: schema,
    appVersion = false,
    gzip = false,
  } = options;
  /** The build's output folder, once resolved. */
  let outDir = "";
  return {
    name: "forest-ui",
    async config(config, { mode }) {
      /** The Vite root. */
      const root = resolve(config.root ?? process.cwd());
      /** Every env variable, not only the `VITE_` ones. */
      const env =
        config.envDir === false
          ? Object.fromEntries(
              Object.entries(process.env).filter(
                (entry): entry is [string, string] => entry[1] !== undefined
              )
            )
          : loadEnv(mode, resolve(root, config.envDir ?? "."), "");
      if (schema) {
        /** The env checked against the schema. */
        const result = await schema["~standard"].validate(env);
        if (result.issues)
          throw new Error(`Invalid env:\n${formatIssues(result.issues)}`);
      }
      /** The checkout's packages folder. */
      const packages = source && resolve(root, source, "packages");
      /** The package.json read for the version. */
      const versionFile =
        appVersion &&
        resolve(root, appVersion === true ? "package.json" : appVersion);
      /** The base path from the env. */
      const base = baseEnv && readBase(env, baseEnv);
      return {
        ...(base && { base }),
        ...(versionFile && {
          define: {
            APP_VERSION: JSON.stringify(
              JSON.parse(readFileSync(versionFile, "utf8")).version
            ),
          },
        }),
        resolve: {
          ...(dedupe && { dedupe: dedupedPackages }),
          ...(packages && {
            alias: [
              {
                find: /^@forest\/ui\/overrides$/,
                replacement: join(packages, "forest-ui", "src/utils/overrides"),
              },
              {
                find: "@forest/ui",
                replacement: join(packages, "forest-ui", "src"),
              },
              {
                find: "@forest/geomap",
                replacement: join(packages, "forest-geomap", "src"),
              },
            ],
          }),
        },
        ...(packages && {
          optimizeDeps: { exclude: ["@forest/ui", "@forest/geomap"] },
        }),
        server: {
          ...(packages && {
            fs: {
              allow: [searchForWorkspaceRoot(root), resolve(root, source)],
            },
          }),
          proxy: readProxy(env, proxy),
        },
      } satisfies UserConfig;
    },
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (!gzip || !outDir) return;
      /** The files to compress. */
      const pattern = gzip === true ? gzipFiles : gzip;
      for (const file of listFiles(outDir))
        if (pattern.test(file) && !file.endsWith(".gz"))
          writeFileSync(
            `${file}.gz`,
            gzipSync(readFileSync(file), {
              level: constants.Z_BEST_COMPRESSION,
            })
          );
    },
  };
}
