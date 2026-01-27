import { defineConfig } from "tsup";

export default defineConfig([
  {
    dts: true,
    clean: true,
    entry: ["./src/**/*.(ts|tsx)"],
    external: ["react", "react-dom"],
    minify: true,
    outDir: "../../web/src/gen/forest-ui",
    treeshake: true,
    platform: "browser",
    target: "es2020",
    bundle: false,
    format: "esm",
  },
]);
