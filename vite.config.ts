import { defineConfig } from "vite";

import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "lib/index.ts",
      name: "Forest-UI",
      fileName: "forest-ui",
      formats: ["es", "umd"],
    },
    rollupOptions: {
      // Externalize dependencies you don’t want bundled
      external: [],
      output: {
        globals: {},
      },
    },
    outDir: "build",
  },
  define: {
    APP_VERSION: JSON.stringify(
      JSON.parse(
        fs.readFileSync(path.resolve(__dirname, "package.json"), "utf8")
      ).version
    ),
  },
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "lib"),
    },
  },
});
