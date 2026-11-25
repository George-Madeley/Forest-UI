---
name: gen-pr
description: Generate a PR title and a body that fills in the GitHub PR template, to merge the current branch into a target branch (default release). Each section is given as raw markdown to paste into the form.
argument-hint: "[target branch, default: release]"
allowed-tools: Bash(git diff:*), Bash(git log:*), Bash(git status:*), Bash(git branch:*), Bash(git rev-parse:*), Bash(git merge-base:*), Read, Grep, Glob
---

# PR title and body

Describe merging the current branch into `$ARGUMENTS`, or `release` if empty. Don't open the PR; the user does.

## 1. Gather

- `git rev-parse --abbrev-ref HEAD` for the source branch. Stop if it is the target.
- `git log --format='%h %s%n%b' <target>..HEAD` for the commits. Stop if there are none.
- `git diff --stat <target>...HEAD` and `git diff <target>...HEAD`.
- `git status --short`: mention uncommitted changes in a note, since they won't be in the PR.
- Read `.github/pull_request_template.md` for the current sections. If they differ from the ones below, follow the
  file.
- The conversation so far, for the reason behind the work and for any checks that were actually run.

## 2. Title

A Conventional Commits header, at most 80 characters:

- **type**: the most significant across the commits: `breaking` > `feat` > `fix` > `perf` > `refactor` > the rest.
- **scope**: only `forest-ui`, `forest-geomap` or `web`. Pick the one the PR is mainly about; omit it when none
  apply.
- **subject**: imperative, lower case, no full stop, describing the PR as a whole.

## 3. Body

One section per template field, in template order:

| Section                      | Content                                                                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview                     | What the PR does and **why**, in one or two short paragraphs.                                                                                                                       |
| Related issues               | `Closes #n` / `Refs #n` found in commits or the branch name; otherwise `None`.                                                                                                      |
| Type of change               | Exactly one dropdown option: `Bug fix`, `New feature`, `Breaking change`, `Refactor`, `Documentation`, `Build / CI` or `Chore`.                                                     |
| Libraries affected           | Task list of `web`, `forest-ui`, `forest-geomap`, ticked (`- [x]`) for each one the diff touches.                                                                                   |
| Changes made                 | Bullets of the notable changes, grouped by library when there are several. Name components, props and files in backticks.                                                           |
| Tests conducted              | Bullets of checks that were **actually run** (build, lint, typecheck, docs page, playground, browser). Never invent any. If none are known, write `- TODO` so the user fills it in. |
| Screenshots                  | `TODO: add before/after screenshots` if the PR changes something visual (components, docs pages); otherwise `None`.                                                                 |
| Breaking changes & migration | For a breaking change, what consumers must change, with a before/after code block. Otherwise `None`.                                                                                |
| Checklist                    | The template's task list. Tick an item only when it is known to be true (e.g. lint was run in this session, commits pass commitlint); leave the rest unticked.                      |

## 4. Output

Raw markdown, so the user can paste each section into its form field:

- A `### Title` heading followed by the title in a fenced `text` block.
- For each section, a `### <Section>` heading followed by its content in a ` ````markdown ` block (four backticks, so
  code blocks inside it survive).
- After the sections, at most a few one-line notes: uncommitted changes, a stale target branch, or TODOs left for the
  user.
