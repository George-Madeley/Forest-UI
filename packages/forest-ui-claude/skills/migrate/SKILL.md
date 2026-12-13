---
name: migrate
description: Move an app that doesn't use @forest/ui yet, or uses older React, MUI or React Router majors than it needs (e.g. React 18 and MUI 6 with @toolpad/core and notistack), onto the versions @forest/ui supports, replacing hand-rolled code with the library's.
argument-hint: "[folder of the app, defaults to the project root]"
disable-model-invocation: true
---

# Migrate an app to forest-ui

Work in the app's folder (`$ARGUMENTS`, else the project root). Move one major version at a time and keep the app
building between steps: commit, or ask the user to, after each one. Network access is needed to install packages and
run published codemods; if a command fails for lack of it, ask the user to run it.

## 1. Survey

1. **Target versions:** the `peerDependencies` of `@forest/ui` (and `@forest/geomap` if the app uses Leaflet), in
   `<submodule>/packages/forest-ui/package.json` or `node_modules/@forest/ui/package.json`. If the app has neither yet,
   follow `/forest-ui:setup` first, then come back.
2. **Current versions:** `react`, `react-dom`, `@mui/material`, `@mui/x-*`, `react-router` or `react-router-dom`,
   `@toolpad/core` and `notistack` in the app's `package.json`.
3. **Code to replace:** search the source for `@toolpad/core`, `notistack`, `Grid2`, calls of the old prototype
   helpers (`.toTitleCase()`, `Object.merge`, ...) and imports of `@forest/ui` that its TSDoc marks `@deprecated`.

Show the user the steps that apply, in the order below, before changing anything.

## 2. React

Only if React is older than the target. Follow React's upgrade guide for each major between the two. Then:

- Install the target `react`, `react-dom`, `@types/react` and `@types/react-dom`.
- Run the codemods the guide names, and fix what `tsc --noEmit` reports.
- Check libraries that pin React (look for peer dependency warnings) and upgrade them too.

## 3. MUI

Only if `@mui/material` is older than the target. Read MUI's migration guide for each major in between, and run its
codemods (`npx @mui/codemod@<version> <codemod> <path>`, as the guide says) on the app's source only. Upgrade
`@mui/icons-material`, `@mui/x-*` and `@emotion/*` alongside.

For the move to MUI 7, as its guide says, the old `Grid` becomes `GridLegacy` and `Grid2` becomes `Grid`, with its
props type and classes. Rename them in that order, so a file that imports both keeps working; then replace
`GridLegacy` with `Grid` where the layout allows.

## 4. React Router

Only if the app uses `react-router-dom` or a `react-router` older than the target. Follow React Router's upgrade
guide for each major: from v7 the package is `react-router` (replace the `react-router-dom` imports and dependency).
Wrap the app in the `AppProvider` adapter for its router (`/forest-ui:setup` shows which).

## 5. Replace hand-rolled code

Use the `forest-ui` skill's API reference for each replacement, and keep behaviour the same.

- **`@toolpad/core`:** `DialogsProvider`, `useDialogs`, `DialogProps` and `OpenDialogOptions` have the same names in
  `@forest/ui` (`@forest/ui/providers/DialogsProvider`, `@forest/ui/hooks/useDialogs`, `@forest/ui/types/dialogs`). Its
  `DashboardLayout`, `PageContainer`, `Account` and `AppProvider` have `@forest/ui` counterparts; compare their props
  before swapping. Remove `@toolpad/core` when nothing imports it.
- **notistack:** render one `NotiProvider` at the app's root in place of the `SnackbarProvider`, and replace
  `useSnackbar`/`enqueueSnackbar`/`closeSnackbar` with `useNoti`'s `addNoti`/`closeNoti`. `NotiProvider` keeps only
  `maxSnack`, `anchorOrigin`, `autoHideDuration` and `preventDuplicate`, and `addNoti` only `variant`, `key`,
  `autoHideDuration`, `persist` and `action` of notistack's options. Custom `Components` become `NotiProvider`'s
  `components`, with any custom variant added to `NotiVariantOverrides`; rework anything else (`content`,
  `TransitionComponent`, `SnackbarProps`, ...). `@forest/ui` doesn't use notistack: remove it when nothing imports it.
- **Prototype helpers** (`Object.explicitKeys`, `x.toTitleCase()`, `Number.withUnits`, ...): replace each call with
  the plain function from `@forest/ui/utils/strings`, `utils/numbers` or `utils/collections`, then delete the app's own
  overrides file and its imports.
- **Deprecated forest-ui imports:** replace each with what its `@deprecated` tag names.
- **Configs:** offer to replace the app's ESLint, Prettier, knip, tsconfig, Vite and Vitest setup with the
  `@forest/config` presets (see `packages/forest-config/README.md` in the submodule or
  `node_modules/@forest/config/README.md`); keep the app's own rules on top.

## 6. Check

Run the app's typecheck, lint, tests and build, start it and check the main pages, and search again for the code
listed in the survey. Summarise what changed and anything left for the user.
