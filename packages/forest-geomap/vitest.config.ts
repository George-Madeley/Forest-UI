import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react({ jsxRuntime: "automatic" })],
  resolve: {
    // Test against @forest/ui's source: its dist doesn't exist until the build,
    // which CI runs after the tests.
    alias: { "@forest/ui": resolve(import.meta.dirname, "../forest-ui/src") },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/utils/setup.ts"],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/**/*.d.ts", "src/**/index.ts"],
      reporter: ["text", "html", "cobertura"],
      // Just under the level reached; raise them as coverage grows.
      thresholds: {
        statements: 98,
        branches: 94,
        functions: 97,
        lines: 99,
      },
    },
  },
});
