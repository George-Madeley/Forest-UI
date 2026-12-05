---
name: new-component
description: Scaffold a new @forest/ui or @forest/geomap component (component, classes, theme overrides, unit tests, barrel export) and its docs on the web site.
disable-model-invocation: true
argument-hint: <ComponentName> [one-line description]
---

# New component

Scaffold `$ARGUMENTS`. The first word is the PascalCase component name (`Name`). Any remaining text is the one-line
description; if there is none, ask for it before writing files.

Derive:

- `Name`: PascalCase, e.g. `ButtonDropdown`
- `name`: camelCase, e.g. `buttonDropdown`
- `Atl<Name>`: the theme key, e.g. `ForestButtonDropdown`
- `<lib>`: the package folder. Names starting with `GeoMap` (e.g. `GeoMapCompass`) go in `forest-geomap` (`@forest/geomap`),
  every other name in `forest-ui` (`@forest/ui`). If the description suggests the other library, ask.

Stop if `packages/<lib>/src/components/<Name>/` already exists.

## 1. Library files

Fill the templates in this skill's `templates/` folder, replacing `Placeholder`, `placeholder` (case-sensitive) and
`__description__`:

| Template                   | Destination                                                  | Library          |
| -------------------------- | ------------------------------------------------------------ | ---------------- |
| `Component.tsx`            | `packages/<lib>/src/components/<Name>/<Name>.tsx`            | both             |
| `componentClasses.ts`      | `packages/<lib>/src/components/<Name>/<name>Classes.ts`      | both             |
| `componentOverrides.d.ts`  | `packages/<lib>/src/components/<Name>/<name>Overrides.d.ts`  | both             |
| `index.ts`                 | `packages/<lib>/src/components/<Name>/index.ts`              | both             |
| `componentClasses.test.ts` | `packages/<lib>/src/components/<Name>/<name>Classes.test.ts` | both             |
| `Component.test.tsx`       | `packages/<lib>/src/components/<Name>/<Name>.test.tsx`       | `@forest/ui`     |
| `GeoMapComponent.test.tsx` | `packages/<lib>/src/components/<Name>/<Name>.test.tsx`       | `@forest/geomap` |

Then:

- Add to `packages/<lib>/src/components/index.ts`, keeping the file's alphabetical order:

  ```ts
  export { default as <Name> } from "./<Name>";
  export * from "./<Name>";
  ```

- Add `import type {} from "./components/<Name>/<name>Overrides";` to
  `packages/<lib>/src/themeCssVarsAugmentation.d.ts`, in alphabetical order, so the theme key is typed for consumers.

Keep the slot list identical in four places: the `<Name>Classes` interface, the `generateUtilityClasses` array,
`ComponentNameToClassKey` in the overrides file, and the expected class map in `<name>Classes.test.ts`. A state slot
that MUI maps to a global class (`active`, `checked`, `disabled`, `error`, `expanded`, `focused`, `focusVisible`,
`open`, `readOnly`, `required`, `selected`) expects `Mui-<slot>`, e.g. `focused: "Mui-focused"`; add a test that
`get<Name>UtilityClass("<slot>")` returns it, as the existing class tests do.

In the component test, replace `it.todo("__behaviour__")` with one `it.todo` per behaviour the description implies, so
the gaps show in the test run until they are written. Keep the accessibility test, and add one per state that renders
different markup (e.g. a menu open); `tests/accessibility.test.ts` fails without it. GeoMap components only work inside a map, so their test renders
with `renderMap` from `tests/utils/render.tsx`; read the map state with the `geoMap()` it returns, and Leaflet layers with
`layersOf` from `tests/utils/leaflet.ts`.

## 2. Docs files

### `@forest/ui`: a page per component

Fill the templates in `templates/docs/`:

| Template            | Destination                                                               |
| ------------------- | ------------------------------------------------------------------------- |
| `item.tsx`          | `web/src/app/docs/forest-ui/components/<Name>/item.tsx`                   |
| `page.tsx`          | `web/src/app/docs/forest-ui/components/<Name>/page.tsx`                   |
| `content.mdx`       | `web/src/app/docs/forest-ui/components/<Name>/content.mdx`                |
| `example-usage.tsx` | `web/src/app/docs/forest-ui/components/<Name>/_examples/<Name>-usage.tsx` |

- Pick a fitting `@mui/icons-material` icon for `item.tsx`.
- Write the page's prose in `content.mdx`; `page.tsx` only exports its metadata. Keep JSX block-level (on its own
  lines): the forest-ui Claude plugin turns the page into a markdown guide and fails on inline JSX or components it has
  no mapping for (see CLAUDE.md).
- Import `<name>NavItem` in `web/src/app/docs/forest-ui/components/item.tsx` and add it to `children` (the list is sorted at
  runtime, so position doesn't matter).
- If the component spans several source folders (contexts, hooks, utils), add them under the page's route in
  `extraSources` in `web/scripts/libraries.ts`.

### `@forest/geomap`: a section on a category page

GeoMap documents components by topic (`map`, `controls`, `devices`, `layers`, `offline`, `shapes`). Ask which page fits
if the description doesn't make it clear.

- Add a section for the component to `web/src/app/docs/forest-geomap/<category>/page.tsx`, following the existing sections.
- Add an example as `web/src/app/docs/forest-geomap/<category>/_examples/<Name>-usage.tsx` (based on
  `templates/docs/example-usage.tsx`, rendered inside a `GeoMap`), and load it through the page's
  `_examples/index.tsx` with `next/dynamic` and `ssr: false`, since Leaflet reads `window` on import.
- Add `"components/<Name>"` to the category's route in the `forestGeoMap` `extraSources` in `web/scripts/libraries.ts`, so
  its API reference links to the page.

Don't touch `web/src/gen/` in either library; it is regenerated on dev/build.

## 3. Conventions

- TSDoc on every exported symbol, prop, and the default export (`@param`, `@returns`, `@default`).
- Follow the comment rules in CLAUDE.md: no narrating comments.
- `"use client";` on the component and on every example.

## 4. Verify

- `yarn lint:fix`, which also sorts the named imports the templates can't order for every name
- `yarn workspace @forest/<ui|geomap> test`
- `yarn workspace @forest/<ui|geomap> build`
- `yarn workspace web typecheck`

Report the files created, and stop so the user can review.
