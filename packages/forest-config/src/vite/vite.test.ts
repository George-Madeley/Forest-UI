import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

import type { ConfigEnv, Plugin, ResolvedConfig, UserConfig } from "vite";
import { describe, expect, it } from "vitest";

import { tempDirPerTest } from "../../tests/utils/tempDir.ts";
import forestUi, {
  type ForestUiViteOptions,
  type StandardSchema,
} from "./index.ts";

/** The current test's temporary folder. */
const temp = tempDirPerTest();

/** The env Vite passes to `config`. */
const configEnv: ConfigEnv = { command: "serve", mode: "development" };

/**
 * Runs the plugin's `config` hook in the temporary folder.
 *
 * @param options - The plugin's options.
 * @param env - The `.env` file's contents.
 * @param user - The app's own config, besides the root.
 * @returns The config the plugin adds.
 */
async function configOf(
  options: ForestUiViteOptions,
  env = "",
  user: UserConfig = {}
): Promise<UserConfig> {
  writeFileSync(join(temp(), ".env"), env);
  /** The plugin. */
  const plugin: Plugin = forestUi(options);
  /** Its config hook. */
  const hook = plugin.config;
  if (typeof hook !== "function") throw new Error("No config hook.");
  return (await hook.call(
    // The hook doesn't use its context.
    {} as ThisParameterType<typeof hook>,
    { ...user, root: temp() },
    configEnv
  )) as UserConfig;
}

/**
 * A Standard Schema that requires `VITE_API`.
 */
const schema: StandardSchema = {
  "~standard": {
    version: 1,
    vendor: "test",
    validate: (value) =>
      value && typeof value === "object" && "VITE_API" in value
        ? { value }
        : { issues: [{ message: "Required", path: [{ key: "VITE_API" }] }] },
  },
};

describe("forestUi", () => {
  it("dedupes React and MUI, and adds nothing else by default", async () => {
    /** The added config. */
    const config = await configOf({});
    expect(config.resolve?.dedupe).toContain("react");
    expect(config.resolve?.alias).toBeUndefined();
    expect(config.base).toBeUndefined();
    expect(config.server?.proxy).toEqual({});
    expect((await configOf({ dedupe: false })).resolve?.dedupe).toBeUndefined();
  });

  it("aliases the libraries to a checkout's sources", async () => {
    /** The added config. */
    const config = await configOf({ source: "../imports/forest-ui" });
    expect(config.resolve?.alias).toEqual([
      {
        find: /^@forest\/ui\/overrides$/,
        replacement: join(
          temp(),
          "..",
          "imports/forest-ui/packages/forest-ui/src/utils/overrides"
        ),
      },
      {
        find: "@forest/ui",
        replacement: join(
          temp(),
          "..",
          "imports/forest-ui/packages/forest-ui/src"
        ),
      },
      {
        find: "@forest/geomap",
        replacement: join(
          temp(),
          "..",
          "imports/forest-ui/packages/forest-geomap/src"
        ),
      },
    ]);
    expect(config.optimizeDeps?.exclude).toEqual([
      "@forest/ui",
      "@forest/geomap",
    ]);
    expect(config.server?.fs?.allow).toContain(
      join(temp(), "..", "imports/forest-ui")
    );
  });

  it("reads the base and proxies from the env", async () => {
    /** The added config. */
    const config = await configOf(
      {
        baseEnv: "VITE_PROXY_PATH",
        proxy: {
          "/api": {
            env: "GRPC_PROXY_ADDRESS",
            default: "http://localhost:8080",
          },
          "/tiles": "http://tiles",
          "/unset": { env: "UNSET" },
        },
      },
      "VITE_PROXY_PATH=/ia/\n"
    );
    expect(config.base).toBe("/ia/");
    expect(Object.keys(config.server?.proxy ?? {})).toEqual(["/api", "/tiles"]);
    expect(config.server?.proxy?.["/api"]).toMatchObject({
      target: "http://localhost:8080",
    });
    await expect(
      configOf({ baseEnv: "VITE_PROXY_PATH" }, "VITE_PROXY_PATH=ia\n")
    ).rejects.toThrow('VITE_PROXY_PATH must start and end with "/"');
  });

  it("checks the env against a schema", async () => {
    await expect(configOf({ env: schema })).rejects.toThrow(
      "Invalid env:\n- VITE_API: Required"
    );
    await expect(
      configOf({ env: schema }, "VITE_API=x\n")
    ).resolves.toBeTruthy();
  });

  it("reads process.env when envDir is false", async () => {
    process.env.VITE_PROXY_PATH = "/env/";
    try {
      /** The added config. */
      const config = await configOf(
        { baseEnv: "VITE_PROXY_PATH" },
        "VITE_PROXY_PATH=/file/\n",
        { envDir: false }
      );
      expect(config.base).toBe("/env/");
    } finally {
      delete process.env.VITE_PROXY_PATH;
    }
  });

  it("defines APP_VERSION from a package.json", async () => {
    writeFileSync(join(temp(), "package.json"), '{"version":"1.2.3"}');
    expect((await configOf({ appVersion: true })).define).toEqual({
      APP_VERSION: '"1.2.3"',
    });
  });

  it("writes gzip copies of the build", () => {
    /** The build folder. */
    const outDir = join(temp(), "build");
    mkdirSync(join(outDir, "assets"), { recursive: true });
    writeFileSync(join(outDir, "assets", "a.js"), "console.log(1);");
    writeFileSync(join(outDir, "a.png"), "png");
    /** The plugin. */
    const plugin = forestUi({ gzip: true });
    if (
      typeof plugin.configResolved !== "function" ||
      typeof plugin.closeBundle !== "function"
    )
      throw new Error("Missing hooks.");
    plugin.configResolved.call(
      // The hooks don't use their context.
      {} as ThisParameterType<typeof plugin.configResolved>,
      { root: temp(), build: { outDir: "build" } } as ResolvedConfig
    );
    plugin.closeBundle.call({} as ThisParameterType<typeof plugin.closeBundle>);
    expect(
      gunzipSync(readFileSync(join(outDir, "assets", "a.js.gz"))).toString()
    ).toBe("console.log(1);");
    expect(existsSync(join(outDir, "a.png.gz"))).toBe(false);
  });
});
