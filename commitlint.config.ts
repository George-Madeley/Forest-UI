import { RuleConfigSeverity, UserConfig } from "@commitlint/types";

const configuration: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  formatter: "@commitlint/format",
  rules: {
    "type-enum": [
      RuleConfigSeverity.Error,
      "always",
      [
        "build",
        "chore",
        "ci",
        "docs",
        "feat",
        "fix",
        "ignore",
        "perf",
        "rebase",
        "refactor",
        "revert",
        "style",
        "test",
        "wip",
      ],
    ],
    "scope-enum": [
      RuleConfigSeverity.Error,
      "always",
      // `release` is the scope of semantic-release's own version commits.
      [
        "forest-config",
        "forest-form",
        "forest-geomap",
        "forest-ui",
        "forest-ui-claude",
        "release",
        "web",
      ],
    ],
  },
};

export default configuration;
