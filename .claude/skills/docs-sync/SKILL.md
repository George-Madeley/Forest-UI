---
name: docs-sync
description: Check that library changes on the current branch are documented in TSDoc and on the docs site. Use before opening a PR, or after changing packages/forest-ui, packages/forest-geomap or packages/forest-form.
argument-hint: "[base branch, default: release]"
allowed-tools: Read, Grep, Glob, Bash(git diff:*), Bash(git log:*), Bash(git status:*)
---

# Docs sync check

CLAUDE.md requires every change to `packages/*` to be documented in two places: inline (TSDoc) and on the docs site in
`web`. This skill reports the gaps. It is read-only; it does not fix anything unless the user asks afterwards.

## 1. Collect changes

Base is `$ARGUMENTS`, or `release` if empty.

- `git diff --name-status <base>...HEAD -- packages/*/src`
- `git diff --name-status -- packages/*/src` (uncommitted changes count too)
- `git diff <base>...HEAD -- packages/*/src` for the content

If nothing changed, say so and stop.

## 2. Map each changed source file to its docs page

| Package                  | Docs root                         |
| ------------------------ | --------------------------------- |
| `packages/forest-ui`     | `web/src/app/docs/forest-ui/`     |
| `packages/forest-geomap` | `web/src/app/docs/forest-geomap/` |
| `packages/forest-form`   | `web/src/app/docs/forest-form/`   |

- Default match: `src/<category>/<Name>/...` → `<docs root>/<category>/<Name>/`: its `content.mdx`, or its `page.tsx`
  for pages not yet moved to MDX.
- Otherwise look up `extraSources` in `web/scripts/libraries.ts`. It maps a docs route to source paths (relative to
  `src`, no extension) that the page also covers.
- No match at all: report it as **undocumented** and suggest the closest page.
- `web/src/gen/` is generated API reference; ignore it. A missing generated entry is not a gap.

## 3. Check each change

For each added or changed export (component, hook, function, type, prop, class key):

- **TSDoc**: the export and each public prop/field has a TSDoc block. Functions have `@param` and `@returns`; optional
  props with a default have `@default`. The text matches the new behaviour.
- **Docs page**: the page (or one of its `_examples/`) mentions new props, options, and behaviour, and drops removed
  ones. Read the page; don't guess from the file name.
- **Nav**: a new page has an `item.tsx` and is imported into its category's `item.tsx`.
- **Breaking changes**: removed or renamed exports or props, or changed defaults. Flag these, since the commit needs a
  `BREAKING CHANGE:` footer for semantic-release.

## 4. Report

Group the gaps by docs page:

```
<docs page path>
  - [TSDoc]    <file>:<line> <symbol>: <what's missing>
  - [Docs]     <prop/behaviour> not described
  - [Breaking] <what changed>
```

End with a count of pages checked and gaps found. If there are no gaps, say so in one line.
