import createMDX from "@next/mdx";
import { existsSync, readFileSync } from "fs";
import type { NextConfig } from "next";
import { resolve } from "path";
import remarkGfm from "remark-gfm";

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
    // In dev, a broken generator shouldn't stop the docs: the last output is
    // still in place. Builds must not ship stale docs.
    if (!isProd && existsSync(resolve(process.cwd(), "src/gen/api"))) {
      console.warn(
        "⚠️ Pre-build generation failed; serving the last generated docs:",
        error
      );
    } else {
      console.error("Pre-build generation failed:", error);
      process.exit(1);
    }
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
   * CI sets `APP_VERSION` to the upcoming release when it builds the image
   * before the release bumps package.json.
   */
  const appVersion = process.env.APP_VERSION || rootPkg.version || "0.0.0";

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
    redirects: async () => [
      {
        source: "/docs/forest-ui/modules/dialogs",
        destination: "/docs/forest-ui/dialogs/Dialogs",
        permanent: true,
      },
      {
        source: "/docs/forest-ui/modules/dialogs/progress",
        destination: "/docs/forest-ui/dialogs/ProgressDialog",
        permanent: true,
      },
      {
        source: "/docs/forest-ui/modules/dialogs/editor",
        destination: "/docs/forest-ui/dialogs/EditorDialog",
        permanent: true,
      },
      {
        source:
          "/docs/forest-ui/components/:name(CoordinateField|PasswordField|PhoneField)",
        destination: "/docs/forest-ui/fields/:name",
        permanent: true,
      },
    ],
    webpack: (webpackConfig) => {
      for (const [index, rule] of webpackConfig.module.rules.entries()) {
        // In dev, React Refresh appends its runtime to code in the browser
        // bundle only, so a `?raw` or `?example` import would differ from the
        // server's and break hydration.
        if (
          Array.isArray(rule?.use) &&
          !rule.resourceQuery &&
          rule.use.some((loader: unknown) =>
            String(
              typeof loader === "object" && loader && "loader" in loader
                ? loader.loader
                : loader
            ).includes("react-refresh")
          )
        ) {
          rule.resourceQuery = { not: [/raw/, /example/] };
        }
        if (!rule.test && rule.oneOf) {
          webpackConfig.module.rules[index].oneOf = [
            {
              resourceQuery: /raw/,
              type: "asset/source",
            },
            {
              resourceQuery: /example/,
              type: "javascript/auto",
              use: resolve(process.cwd(), "loaders/exampleLoader.ts"),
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
   * MDX wrapper, so `.md` and `.mdx` files can be pages.
   */
  const withMDX = createMDX({
    extension: /\.(md|mdx)$/,
    // GitHub-flavoured markdown, for tables.
    options: { remarkPlugins: [remarkGfm] },
  });

  return withMDX(nextConfig);
}
