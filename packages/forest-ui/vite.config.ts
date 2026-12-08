import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync, readFileSync } from "fs";
import { glob } from "glob";
import { dirname, resolve } from "path";
import preserveDirectives from "rollup-preserve-directives";
import { fileURLToPath } from "url";
import { defineConfig, Plugin } from "vite";
import dts, { PluginOptions as DtsPluginOptions } from "vite-plugin-dts";

const packageJson = JSON.parse(
  readFileSync(resolve(__dirname, "package.json"), "utf-8")
);

// Get all peer dependencies
const peerDeps = [
  ...Object.keys(packageJson.peerDependencies || {}),
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "@emotion",
  "@mui",
  "@toolpad",
];

const dtsPluginOptions: DtsPluginOptions = {
  tsconfigPath: "./tsconfig.app.json",
  insertTypesEntry: true,
  include: ["src/**/*"],
  exclude: ["src/**/*.test.ts", "src/**/*.test.tsx", "src/**/*.stories.tsx"],
};

/**
 * Copies hand-written declaration files, such as the `*Overrides.d.ts` theme
 * augmentations, into `dist/types`. vite-plugin-dts only emits declarations
 * for compiled files.
 */
function copyDeclarations(): Plugin {
  return {
    name: "copy-declarations",
    apply: "build",
    closeBundle() {
      for (const file of glob.sync("src/**/*.d.ts")) {
        const dest = resolve(
          __dirname,
          "dist/types",
          file.replace(/^src[/\\]/, "")
        );
        mkdirSync(dirname(dest), { recursive: true });
        copyFileSync(resolve(__dirname, file), dest);
      }
    },
  };
}

export default defineConfig({
  plugins: [
    preserveDirectives(),
    react({
      jsxRuntime: "automatic",
    }),
    dts({
      ...dtsPluginOptions,
      outDir: "dist/types",
    }),
    copyDeclarations(),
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
              // Built through their `?worker&inline` import, not as entries.
              "src/**/*.worker.ts",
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
          generatedCode: {
            symbols: true,
          },
        },
        {
          format: "cjs",
          dir: "dist/cjs",
          entryFileNames: "[name].cjs",
          preserveModules: true,
          preserveModulesRoot: "src",
          exports: "named",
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
