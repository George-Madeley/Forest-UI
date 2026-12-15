---
name: setup
description: Set up a project to use Forest UI (@forest/ui), and optionally Forest GeoMap (@forest/geomap) and Forest Form (@forest/form), from an forest-ui git submodule or the npm packages: path aliases, peer dependencies, AppProvider and linter ignores.
argument-hint: "[geomap] [form]"
disable-model-invocation: true
---

# Set up forest-ui in this project

First work out how the project gets the libraries:

- **Submodule:** `.gitmodules` lists a submodule holding `packages/forest-ui/package.json`. Below, `<forest-ui>` is its
  path relative to the project root, e.g. `imports/forest-ui`.
- **npm:** `@forest/ui` is in the project's `package.json` dependencies.
- **Neither:** ask which the user wants. For a submodule, they add it as the forest-ui Installation docs page describes
  (`git submodule add https://github.com/George-Madeley/Forest-UI.git <path>`), then run this skill again. For npm,
  the packages are public on npmjs.org. Ask the user to confirm before installing, then add `@forest/ui` (and `@forest/geomap`, `@forest/form`) with the project's package
  manager.

Set up GeoMap too if `$ARGUMENTS` contains `geomap`, or if the user asks for maps. Set up Form too if it contains
`form`, or if the project uses react-hook-form.

The plugin's hooks need Node 22.18 or later (`node --version`); if it's older, tell the user.

Inspect the project before changing anything: its package manager (lockfile), framework and router
(`package.json`, `vite.config.*`, `next.config.*`, `react-router.config.*`), and its tsconfig files. Change only
what is missing, and show the user each change.

## 1. TypeScript paths (submodule only)

The npm packages need no paths or aliases: skip to step 3. In the tsconfig that compiles the app's source (`tsconfig.app.json` in Vite's template, else `tsconfig.json`), add
to `compilerOptions.paths`, and exclude the submodule so the project doesn't typecheck the library's own tests:

```json
{
  "compilerOptions": {
    "paths": {
      "@forest/ui/*": ["<forest-ui>/packages/forest-ui/src/*"],
      "@forest/geomap/*": ["<forest-ui>/packages/forest-geomap/src/*"],
      "@forest/form/*": ["<forest-ui>/packages/forest-form/src/*"]
    }
  },
  "exclude": ["<forest-ui>/packages/**/*"]
}
```

Leave out `@forest/geomap/*` without GeoMap, and `@forest/form/*` without Form. Paths are relative to the tsconfig's `baseUrl`, or to the tsconfig
itself without one.

## 2. Bundler alias (submodule only)

- **Vite:** add `resolve.alias` entries in `vite.config.*`:
  `"@forest/ui": resolve(__dirname, "<forest-ui>/packages/forest-ui/src")`, and the same for `@forest/geomap` and `@forest/form`.
- **Next.js:** nothing more; Next resolves tsconfig `paths`.
- **Anything else:** tell the user the bundler needs the same aliases, and stop at this step for it.

## 3. Peer dependencies

Read `peerDependencies` and `peerDependenciesMeta` in `@forest/ui`'s `package.json` (`<forest-ui>/packages/forest-ui/` or
`node_modules/@forest/ui/`), `@forest/geomap`'s with GeoMap and `@forest/form`'s with Form (react-hook-form), skipping `@forest` packages. Install every required peer the project
lacks, at the range given, with the project's package manager. Leave optional peers out unless the project's
router is one of them (`next`, `react-router`, `@tanstack/react-router`); the forest-ui skill lists which modules need
the others. With GeoMap, also add `@types/leaflet` as a dev dependency, and `protomaps-leaflet` only if the user
wants vector layers. Ask before installing: it needs network access.

## 4. AppProvider

Render one `AppProvider` adapter at the app's root, around everything that uses @forest/ui, with a MUI theme. Use the
adapter for the project's router, imported from its own folder:

| Router               | Import                                                       |
| -------------------- | ------------------------------------------------------------ |
| Next.js (either)     | `@forest/ui/providers/AppProvider/NextAppProvider`           |
| Next.js app router   | `@forest/ui/providers/AppProvider/NextAppProviderApp`        |
| Next.js pages router | `@forest/ui/providers/AppProvider/NextAppProviderPages`      |
| React Router         | `@forest/ui/providers/AppProvider/ReactRouterAppProvider`    |
| Remix                | `@forest/ui/providers/AppProvider/RemixAppProvider`          |
| TanStack Router      | `@forest/ui/providers/AppProvider/TanStackRouterAppProvider` |
| None                 | `@forest/ui/providers/AppProvider/AppProvider`               |

Each is a default export taking `theme` and `children`. Create the theme with MUI's `createTheme`, with
`colorSchemes: { light: {}, dark: {} }` for light and dark mode. With React Router, render the adapter inside the
router, in the root layout around `<Outlet />`. Reuse an existing MUI `ThemeProvider`'s theme and replace the
provider rather than nesting both. Check the adapter's props in the reference
(`api/providers/AppProvider.md` under the forest-ui skill's `references/`) if it exists.

## 5. GeoMap

With GeoMap, import `@forest/geomap/styles/leaflet` once in the root layout or entry file. With Next.js, or React Router
with server rendering, maps must render on the client only: load the component that contains a map with
`createClientGeoMap(() => import("./Map"))` from `@forest/geomap/utils/createClientGeoMap`, in a `"use client"` file.

## 6. Linters and formatters (submodule only)

Add `<forest-ui>` to the ignores of every linter and formatter the project uses (ESLint `ignores`, `.prettierignore`,
etc.), so they never change the submodule.

## 7. Finish

Run the project's typecheck. Then, with a submodule, if `references/index.md` doesn't exist under the forest-ui skill's
folder, tell the user to run `/forest-ui:init`.
