import { RuleConfigSeverity, UserConfig } from "@commitlint/types";

const configuration: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  formatter: "@commitlint/format",
  rules: {
    "type-enum": [
      RuleConfigSeverity.Error,
      "always",
      [
        "breaking",
        "build",
        "chore",
        "ci",
        "docs",
        "feat",
        "fix",
        "perf",
        "rebase",
        "refactor",
        "revert",
        "style",
        "test",
        "wip",
      ],
    ],
  },
};

export default configuration;
