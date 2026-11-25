---
name: gen-commit
description: Generate a Conventional Commits message for the staged changes, wrapped at 80 characters, explaining what changed and why. Use when the user asks for a commit message.
argument-hint: "[extra context for the message]"
allowed-tools: Bash(git diff:*), Bash(git status:*), Bash(git log:*), Bash(npx commitlint:*), Bash(awk:*), Read, Grep, Glob
---

# Commit message

Write a commit message for the **staged** changes. Don't commit; the user commits. Use `$ARGUMENTS` as extra context
when given.

## 1. Gather

- `git diff --cached --stat` and `git diff --cached`. If nothing is staged, say so and stop.
- `git log --format='%s' -10` for the subject style.
- The conversation so far: it often holds the _why_ (the bug, the user's request, the rejected alternative). Read the
  changed files when the diff alone doesn't explain the reason.

## 2. Format

```
<type>(<scope>): <subject>

<why: one short paragraph>

- <change>
- <change>
```

- **type**: one of `feat`, `fix`, `perf`, `refactor`, `docs`, `style`, `test`, `build`, `ci`, `chore`, `revert`,
  `breaking`, `wip`, `rebase` (see `commitlint.config.ts`).
  - Use `breaking` for any change that breaks consumers of a published package (removed or renamed exports or props,
    changed defaults, new required peer deps). semantic-release maps it to a major version.
- **scope**: only `forest-ui`, `forest-geomap` or `web`.
  - `packages/forest-ui` → `forest-ui`, `packages/forest-geomap` → `forest-geomap`, `web/` →
    `web`.
  - Spans several: the one the change is mainly about. A library change with its docs page is scoped to the library.
  - None of them (root config, `.claude/`, `tests/`, CI, Docker): omit the scope, e.g. `chore: ...`.
- **subject**: imperative, lower case, no full stop. It says what the change does for the user of the code, not which
  files moved.
- **body**:
  - First a paragraph on **why**: the problem, the need, or the reason for this approach. Skip it only for a
    self-explanatory one-line change.
  - Then bullets for the notable changes. Each says what changed and, where it isn't obvious, why. Name components,
    props and files in plain text, without backticks.
  - Leave out trivial details (imports, formatting, renames that follow from the main change).
- **No trailers**: no `Co-Authored-By`, `Signed-off-by` or "Generated with" lines.

## 3. Wrap at 80 characters

- Every line, including the header, is at most 80 characters.
- Wrap at word boundaries. Continuation lines of a bullet are indented two spaces.
- Don't break URLs, paths or identifiers; a single unbreakable word may overflow.

## 4. Check

Before printing, run both on the exact message (heredoc on stdin):

- `npx commitlint` must report no problems.
- `awk 'length > 80 { print NR": "length }'` must print nothing, apart from lines that are one unbreakable word.

Fix and recheck on failure.

## 5. Output

Print the message in a single fenced `text` block, and nothing else apart from a one-line note if you made a judgement
call the user should know about (e.g. choosing `breaking`, or omitting the scope).
