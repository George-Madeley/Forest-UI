import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: {
      "@forest/ui": resolve(
        __dirname,
        "/path/to/imports/forest-ui/packages/forest-ui/src"
      ),
      "@forest/geomap": resolve(
        __dirname,
        "/path/to/imports/forest-ui/packages/forest-geomap/src"
      ),
    },
  },
});
