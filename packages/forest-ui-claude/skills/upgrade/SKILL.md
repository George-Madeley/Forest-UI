---
name: upgrade
description: Move the project's forest-ui git submodule to another release of @forest/ui and @forest/geomap, and update the project's code for the breaking changes in between.
argument-hint: "[version, e.g. 2.1.0; defaults to the latest release]"
disable-model-invocation: true
---

# Upgrade forest-ui

The submodule root is two folders above this plugin's root, i.e. three above this skill's base directory
(`<submodule>/packages/forest-ui-claude/skills/upgrade`). Run git there with `git -C <submodule root>`.

1. **Check it's clean.** If `git -C <submodule root> status --porcelain` lists changes, stop: they would be lost.
2. **Current version:** `version` in `<submodule root>/packages/forest-ui/package.json`.
3. **Target version:** fetch tags (`git -C <submodule root> fetch --tags`; this needs network access, so ask the
   user to run it if it fails). Releases are tagged `v<version>`. Use `$ARGUMENTS` if given, else the highest tag
   from `git -C <submodule root> tag --sort=-v:refname`. Stop if it isn't newer than the current version.
4. **Breaking changes:** read the target's changelog with `git -C <submodule root> show v<target>:CHANGELOG.md`. For
   every release above the current version up to the target (`## [x.y.z]` headings), collect the entries under
   `### ⚠ BREAKING CHANGES` and `### breaking`. Show the user the list before changing anything.
5. **Move the submodule:** `git -C <submodule root> checkout v<target>`.
6. **Regenerate the reference:** from the project root, run
   `npx --no-install tsx <submodule root>/packages/forest-ui-claude/scripts/generatePluginDocs.ts`, as `/forest-ui:init` does, so the
   forest-ui and forest-geomap skills describe the new version.
7. **Peers:** compare the new `peerDependencies` of `packages/forest-ui/package.json` (and `packages/forest-geomap` if the
   project uses GeoMap) with the project's installed versions, and propose the installs needed.
8. **Update the project's code** for each breaking change: search the project (not the submodule) for the changed
   API and update every use, using the regenerated reference for the new API.
9. **Check:** run the project's typecheck, lint and tests, and fix what the upgrade broke.
10. **Report** the old and new versions, the breaking changes and what changed for each, and remind the user to
    commit the new submodule commit along with the code changes.

Never edit files inside the submodule.
