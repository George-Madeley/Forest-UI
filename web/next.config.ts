import createMDX from "@next/mdx";
import { readFileSync } from "fs";
import type { NextConfig } from "next";
import { dirname, join, resolve } from "path";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { fileURLToPath } from "url";

const isProd = process.env.NODE_ENV === "production";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rootPkg = JSON.parse(
  readFileSync(join(resolve(__dirname, ".."), "package.json"), "utf8")
);
const appVersion = rootPkg.version ?? "0.0.0";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  output: "standalone",
  // Add MDX to page extensions
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  typescript: {
    tsconfigPath: isProd ? "tsconfig.build.json" : "tsconfig.json",
  },
  env: {
    NEXT_PUBLIC_APP_VERSION: appVersion,
  },
  webpack: (config) => {
    for (const [index, rule] of config.module.rules.entries()) {
      if (!rule.test && rule.oneOf) {
        config.module.rules[index].oneOf = [
          {
            resourceQuery: /raw/,
            type: "asset/source",
          },
        ].concat(config.module.rules[index].oneOf);
      }
    }

    config.resolve.alias = {
      ...config.resolve.alias,
      "~": resolve(__dirname, "src"),
      "@forest/ui": resolve(__dirname, "src", "gen", "forest-ui"),
    };

    return config;
  },
};

// Configure MDX with options
const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});

// Wrap the config with MDX support
export default withMDX(nextConfig);
