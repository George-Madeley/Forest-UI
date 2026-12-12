import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["**/*.test.ts", "src/vitest/setup.ts"],
      reporter: ["text", "html", "cobertura"],
      // Just under the level reached; raise them as coverage grows.
      thresholds: {
        statements: 95,
        branches: 88,
        functions: 99,
        lines: 99,
      },
    },
  },
});
