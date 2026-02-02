import type { NextConfig } from "next";
import { resolve } from "path";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  output: "standalone",
  typescript: {
    tsconfigPath: isProd ? "tsconfig.build.json" : "tsconfig.json",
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
