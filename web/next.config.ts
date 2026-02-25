import { readFileSync } from "fs";
import type { NextConfig } from "next";
import { dirname, join, resolve } from "path";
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

export default nextConfig;
