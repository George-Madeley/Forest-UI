import react from "@vitejs/plugin-react";
import { readFileSync } from "fs";
import { glob } from "glob";
import { resolve } from "path";
import preserveDirectives from "rollup-preserve-directives";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import dts, { PluginOptions as DtsPluginOptions } from "vite-plugin-dts";
import { viteStaticCopy } from "vite-plugin-static-copy";

const packageJson = JSON.parse(
  readFileSync(resolve(__dirname, "package.json"), "utf-8")
);

// Get all peer dependencies
const peerDeps = [
  ...Object.keys(packageJson.peerDependencies || {}),
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "@mui",
  "@toolpad",
];

const dtsPluginOptions: DtsPluginOptions = {
  tsconfigPath: "./tsconfig.app.json",
  insertTypesEntry: true,
  include: ["src/**/*"],
  exclude: ["src/**/*.test.ts", "src/**/*.test.tsx", "src/**/*.stories.tsx"],
};

export default defineConfig({
  plugins: [
    preserveDirectives(),
    react({
      jsxRuntime: "automatic",
    }),
    dts({
      ...dtsPluginOptions,
      outDir: "dist/esm",
    }),
    dts({
      ...dtsPluginOptions,
      outDir: "dist",
    }),
    viteStaticCopy({
      targets: [
        {
          src: "src/**/*.d.ts",
          // for some reason `/esm` does not work
          dest: "dist/../esm",
        },
        {
          src: "src/**/*.d.ts",
          // for some reason `/` does no work
          dest: "dist/..",
        },
      ],
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "@forest/ui",
    },
    rollupOptions: {
      external: (id) => {
        // Check if it's a peer dependency or subpath of a peer dependency
        return peerDeps.some((dep) => id === dep || id.startsWith(`${dep}/`));
      },
      input: Object.fromEntries(
        glob
          .sync("src/**/*.{ts,tsx}", {
            ignore: [
              "src/**/*.test.ts",
              "src/**/*.test.tsx",
              "src/**/*.stories.tsx",
              "src/**/*.d.ts",
            ],
          })
          .map((file) => {
            // Remove src/ prefix and file extension for entry key
            const filename = file
              .replace(/^src[/|\\]/, "")
              .replace(/\.[^.]+$/, "");
            // Provide absolute path for entry value
            const path = fileURLToPath(new URL(file, import.meta.url));
            return [filename, path];
          })
      ),
      output: [
        {
          format: "es",
          dir: "dist/esm",
          entryFileNames: "[name].mjs",
          preserveModules: true,
          preserveModulesRoot: "src",
          interop: "auto",
          generatedCode: {
            symbols: true,
          },
        },
        {
          format: "cjs",
          dir: "dist",
          entryFileNames: "[name].cjs",
          preserveModules: true,
          preserveModulesRoot: "src",
          exports: "named",
          interop: "auto",
          generatedCode: {
            symbols: true,
          },
        },
      ],
    },
    sourcemap: true,
    emptyOutDir: true,
    minify: false,
  },
});
