---
name: upgrade
description: Move the project to another release of @forest/ui, @forest/geomap and @forest/form (its forest-ui git submodule, or the npm packages), and update the project's code for the breaking changes in between.
argument-hint: "[version, e.g. 2.1.0; defaults to the latest release]"
disable-model-invocation: true
---

# Upgrade forest-ui

Work out how the project gets the libraries: a submodule listed in `.gitmodules` that holds
`packages/forest-ui/package.json`, or the `@forest/ui` npm package. Below, `<submodule>` is the submodule's path. Run git
in it with `git -C <submodule>`. Network access is needed to fetch releases; if a command fails for lack of it, ask
the user to run it.

1. **Current version:** `version` in `@forest/ui`'s `package.json` (`<submodule>/packages/forest-ui/` or
   `node_modules/@forest/ui/`).
2. **Target version:** `$ARGUMENTS` if given, else the latest release:
   - **Submodule:** `git -C <submodule> fetch --tags`, then the highest `v<version>` tag from
     `git -C <submodule> tag --sort=-v:refname`.
   - **npm:** the latest version from the package manager, e.g. `npm view @forest/ui version`.

   Stop if it isn't newer than the current version.

3. **What to change:** for every release above the current version up to the target, oldest first, read its
   migration guide for each library the project uses (`forest-ui`, `forest-geomap`): its breaking changes with before and
   after code, deprecations, and APIs worth adopting.
   - **Submodule:** `git -C <submodule> show v<target>:web/src/app/docs/<library>/migration/<version>/content.mdx`.
   - **npm:** after step 4, `skills/<library>/references/guides/migration/<version>.md` in the installed
     `@forest/ui-claude`.

   A release without a guide, or a target from before the guides, falls back to the changelog: the target's
   `CHANGELOG.md` (`git -C <submodule> show v<target>:CHANGELOG.md`, or `@forest/ui-claude`'s after step 4), whose
   `## [x.y.z]` releases list breaking changes under `### ⚠ BREAKING CHANGES` and `### breaking`. Show the user the
   breaking changes before changing anything (with npm, before step 5).

4. **Move to the target:**
   - **Submodule:** stop if `git -C <submodule> status --porcelain` lists changes, as they would be lost; else
     `git -C <submodule> checkout v<target>`. Then regenerate the reference: from the project root, run
     `npx --no-install tsx <submodule>/packages/forest-ui-claude/scripts/generatePluginDocs.ts`, as `/forest-ui:init`
     does.
   - **npm:** upgrade `@forest/ui`, `@forest/geomap` and `@forest/form` (those the project has) and `@forest/ui-claude` to the
     target together with the project's package manager, e.g.
     `yarn up @forest/ui@<target> @forest/geomap@<target> @forest/form@<target> @forest/ui-claude@<target>`.
5. **Peers:** compare the new `peerDependencies` of `@forest/ui` (and `@forest/geomap`, `@forest/form` if the project uses them) with
   the project's installed versions, and propose the installs needed.
6. **Update the project's code** for each breaking change, following its guide's before and after code: search the project (never the submodule or
   `node_modules`) for the changed API and update every use, using the reference for the new API. The skills read
   the new reference from the next session; until then, read it from the plugin's `skills/*/references/` folders.
7. **Check:** run the project's typecheck, lint and tests, and fix what the upgrade broke.
8. **Report** the old and new versions, the breaking changes and what changed for each. Remind the user to commit
   the new submodule commit, or the updated `package.json` and lockfile, with the code changes.

Never edit the submodule or the installed `@forest` packages.
