import type { Options } from "semantic-release";

/** Publishes the packages only when PUBLISH is "true"; unset or anything else skips it. */
const publish = process.env.PUBLISH === "true";

export default {
  branches: ["release", { name: "develop", prerelease: true }],
  plugins: [
    [
      "@semantic-release/commit-analyzer",
      {
        preset: "conventionalCommits",
        releaseRules: [
          { type: "ignore", release: false },
          { type: "revert", release: "patch" },
          { type: "docs", release: "patch" },
          { type: "style", release: "patch" },
          { type: "chore", release: "patch" },
          { type: "refactor", release: "patch" },
          { type: "test", release: "patch" },
          { type: "build", release: "patch" },
          { type: "ci", release: "patch" },
        ],
        defaultReleaseType: "patch",
      },
    ],
    [
      "@semantic-release/release-notes-generator",
      {
        preset: "conventionalCommits",
        presetConfig: {
          types: [
            { type: "feat", section: "Features" },
            { type: "fix", section: "Fixes" },
            { type: "perf", section: "Performance Improvements" },
            { type: "revert", section: "Reverts" },
            { type: "docs", section: "Documentation", hidden: false },
            { type: "style", section: "Styles", hidden: false },
            { type: "chore", section: "Chores", hidden: false },
            { type: "refactor", section: "Refactors", hidden: false },
            { type: "test", section: "Tests", hidden: false },
            { type: "build", section: "Build", hidden: false },
            { type: "ci", section: "CI/CD", hidden: false },
            { type: "ignore", hidden: true },
          ],
        },
      },
    ],
    [
      "@semantic-release/exec",
      {
        // Also runs in `--dry-run`, so CI can tag the Docker image with the
        // upcoming version before releasing.
        verifyReleaseCmd: "echo ${nextRelease.version} > .release-version",
        prepareCmd:
          "ts-node ./scripts/sync-versions ${nextRelease.version} && ts-node ./scripts/sync-issue-templates ${nextRelease.version} && yarn install --no-immutable",
      },
    ],
    [
      "@semantic-release/npm",
      {
        npmPublish: false, // updates version in package.json during prepare, but does not publish
      },
    ],
    "@semantic-release/changelog",
    [
      // Fixes to lint issues from the generated changelog, then publishes. It
      // publishes in prepare, before the git plugin commits, so a failed
      // publish leaves no release commit or tag. The plugin package ships the
      // changelog, which only now has this release's notes.
      "@semantic-release/exec",
      {
        prepareCmd: [
          "yarn lint:fix",
          ...(publish
            ? [
                "cp CHANGELOG.md packages/forest-ui-claude/CHANGELOG.md",
                "yarn workspaces foreach -A --no-private --topological npm publish --tolerate-republish --tag ${nextRelease.channel || 'latest'}",
              ]
            : ["echo 'PUBLISH is not true: not publishing the packages'"]),
        ].join(" && "),
      },
    ],
    [
      "@semantic-release/git",
      {
        assets: [
          "CHANGELOG.md",
          "yarn.lock",
          "package.json",
          "packages/*/package.json",
          "packages/*/.claude-plugin/plugin.json",
          "web/package.json",
          "tests/package.json",
          ".github/ISSUE_TEMPLATE/*.yml",
        ],
        message:
          "chore(release): ${nextRelease.version}\n\n${nextRelease.notes}",
      },
    ],
    "./scripts/semantic-release-github.ts",
  ],
} satisfies Options;
