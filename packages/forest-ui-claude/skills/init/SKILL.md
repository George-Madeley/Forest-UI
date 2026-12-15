---
name: init
description: Generate the @forest/ui, @forest/geomap and @forest/form API reference that the forest-ui, forest-geomap and forest-form skills read, for projects with the forest-ui submodule. Run again after moving the submodule to another version. The npm package ships the reference.
disable-model-invocation: true
allowed-tools: Bash(npx --no-install tsx:*), Bash(git -C:*), Bash(ls:*), Read
---

# Generate the forest-ui plugin docs

The API reference is generated from the library sources of the forest-ui submodule, so it always matches the version
the project has. Generated files are not committed, so they are built here, with the project's own `typescript`
and `tsx`. Nothing is installed in the submodule.

If this skill's base directory is inside `node_modules`, the plugin is the `@forest/ui-claude` npm package, which ships
the reference for its version: say so and stop.

1. Find the submodule root: two folders above this plugin's root, i.e. three above this skill's base directory
   (`<submodule>/packages/forest-ui-claude/skills/init`). Check it holds `packages/forest-ui/package.json`.
2. Check the project has `typescript` and `tsx` in its `package.json` (either kind of dependency). If one is
   missing, stop and ask the user to add it as a dev dependency with their package manager, e.g.
   `yarn add -D tsx typescript`.
3. From the project root, run `npx --no-install tsx <submodule root>/packages/forest-ui-claude/scripts/generatePluginDocs.ts`. It writes
   `packages/forest-ui-claude/skills/forest-ui/references/`, `skills/forest-geomap/references/` and
   `skills/forest-form/references/` in the submodule.
4. Report the number of reference files written for each library, and the submodule commit they were generated
   from (`git -C <submodule root> rev-parse --short HEAD`).

Types come from the project's `node_modules`, so modules that need an optional peer the project hasn't installed
(e.g. `zxcvbn` for `PasswordField`) are documented with less detail. That's expected: the project doesn't use them.

The generated references are ignored by the submodule's git, so it stays clean.
