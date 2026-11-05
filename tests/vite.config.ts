import { reactRouter } from "@react-router/dev/vite";
import { resolve } from "path";
import { defineConfig } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";

export default defineConfig({
  plugins: [devtoolsJson(), reactRouter()],
  resolve: {
    alias: {
      "@forest/geomap": resolve(
        import.meta.dirname,
        "../packages/forest-geomap/src"
      ),
      "@forest/ui": resolve(import.meta.dirname, "../packages/forest-ui/src"),
    },
    tsconfigPaths: true,
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "@mui/material",
      "@mui/system",
      "@emotion/react",
      "@emotion/styled",
    ],
    // Prevent pre-bundling the @forest-ui as we are including this library via
    // git submodules and not NPM
    exclude: ["@forest/geomap", "@forest/ui"],
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    hmr: {
      host: "localhost",
    },
  },
});
