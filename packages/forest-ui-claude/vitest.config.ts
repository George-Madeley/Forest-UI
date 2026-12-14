import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // The hook tests spawn Node and git and write temp projects; a busy CI
    // agent has stalled them past the 5 s default.
    testTimeout: 30_000,
    include: ["{hooks,scripts}/**/*.test.ts"],
    coverage: {
      provider: "v8",
      // The hook scripts, and hookInput which only they call, run in child
      // processes, which v8 can't measure.
      include: ["hooks/lib/**/*.ts", "scripts/mdxToMarkdown.ts"],
      exclude: ["**/*.test.ts", "hooks/lib/index.ts", "hooks/lib/hookInput.ts"],
      reporter: ["text", "html", "cobertura"],
      // Just under the level reached; raise them as coverage grows.
      thresholds: {
        statements: 95,
        branches: 90,
        functions: 95,
        lines: 95,
      },
    },
  },
});
