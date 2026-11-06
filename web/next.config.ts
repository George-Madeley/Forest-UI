import createMDX from "@next/mdx";
import { readFileSync } from "fs";
import type { NextConfig } from "next";
import { resolve } from "path";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

import { runPrebuildGenerators } from "./scripts";

/**
 * Indicates whether the current process is running in production mode.
 */
const isProd = process.env.NODE_ENV === "production";

/**
 * Builds and returns the Next.js configuration, running all pre-build
 * generation steps first.
 *
 * @remarks
 * Next.js supports exporting an async function (instead of a plain object)
 * from `next.config.ts`/`.js`. Next calls this function and awaits its
 * result before using the config, which lets us run async generation here
 * without relying on unsupported top-level `await` in the compiled config
 * module.
 *
 * @returns The finalized, MDX-wrapped Next.js configuration.
 */
export default async function config(): Promise<NextConfig> {
  try {
    await runPrebuildGenerators();
  } catch (error) {
    console.error("Pre-build generation failed:", error);
    process.exit(1);
  }

  /**
   * Workspace root package metadata. semantic-release versions the root
   * package, so it holds the released version.
   */
  const rootPkg = JSON.parse(
    readFileSync(resolve(process.cwd(), "..", "package.json"), "utf8")
  );

  /**
   * Application version exposed to the browser via NEXT_PUBLIC_APP_VERSION.
   */
  const appVersion = rootPkg.version ?? "0.0.0";

  /**
   * Base Next.js configuration, prior to MDX wrapping.
   */
  const nextConfig: NextConfig = {
    reactStrictMode: true,
    typedRoutes: true,
    output: "standalone",
    pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
    typescript: {
      tsconfigPath: isProd ? "tsconfig.build.json" : "tsconfig.json",
    },
    env: {
      NEXT_PUBLIC_APP_VERSION: appVersion,
    },
    images: {
      // Next 16 only optimises local images with a query string when a pattern
      // allows it.
      localPatterns: [{ pathname: "/images/**", search: "" }],
    },
    webpack: (webpackConfig) => {
      for (const [index, rule] of webpackConfig.module.rules.entries()) {
        if (!rule.test && rule.oneOf) {
          webpackConfig.module.rules[index].oneOf = [
            {
              resourceQuery: /raw/,
              type: "asset/source",
            },
          ].concat(webpackConfig.module.rules[index].oneOf);
        }
      }

      webpackConfig.resolve.alias = {
        ...webpackConfig.resolve.alias,
        "~": resolve(process.cwd(), "src"),
      };

      return webpackConfig;
    },
  };

  /**
   * MDX wrapper with math support via remark/rehype plugins.
   */
  const withMDX = createMDX({
    extension: /\.(md|mdx)$/,
    options: {
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    },
  });

  return withMDX(nextConfig);
}
