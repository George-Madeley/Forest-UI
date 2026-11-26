---
name: new-component
description: Scaffold a new @forest/ui component (component, classes, theme overrides, barrel export) and its docs page on the web site.
disable-model-invocation: true
argument-hint: <ComponentName> [one-line description]
---

# New @forest/ui component

Scaffold `$ARGUMENTS`. The first word is the PascalCase component name (`Name`). Any remaining text is the one-line
description; if there is none, ask for it before writing files.

Derive:

- `Name`: PascalCase, e.g. `ButtonDropdown`
- `name`: camelCase, e.g. `buttonDropdown`
- `Atl<Name>`: the theme key, e.g. `ForestButtonDropdown`

Stop if `packages/forest-ui/src/components/<Name>/` already exists.

## 1. Library files

Fill the templates in this skill's `templates/` folder, replacing `Placeholder`, `placeholder` (case-sensitive) and `__description__`:

| Template                  | Destination                                                     |
| ------------------------- | --------------------------------------------------------------- |
| `Component.tsx`           | `packages/forest-ui/src/components/<Name>/<Name>.tsx`           |
| `componentClasses.ts`     | `packages/forest-ui/src/components/<Name>/<name>Classes.ts`     |
| `componentOverrides.d.ts` | `packages/forest-ui/src/components/<Name>/<name>Overrides.d.ts` |
| `index.ts`                | `packages/forest-ui/src/components/<Name>/index.ts`             |
| `Component.test.tsx`      | `packages/forest-ui/src/components/<Name>/<Name>.test.tsx`      |

Then add to `packages/forest-ui/src/components/index.ts`, keeping the file's alphabetical order:

```ts
export { default as <Name> } from "./<Name>";
export * from "./<Name>";
```

In the test, replace `it.todo("__behaviour__")` with one `it.todo` per behaviour the description implies, so the gaps
show in the test run until they are written.

Keep the slot list identical in three places: the `<Name>Classes` interface, the `generateUtilityClasses` array, and
`ComponentNameToClassKey` in the overrides file.

## 2. Docs files

Fill the templates in `templates/docs/`:

| Template            | Destination                                                               |
| ------------------- | ------------------------------------------------------------------------- |
| `item.tsx`          | `web/src/app/docs/forest-ui/components/<Name>/item.tsx`                   |
| `page.tsx`          | `web/src/app/docs/forest-ui/components/<Name>/page.tsx`                   |
| `example-usage.tsx` | `web/src/app/docs/forest-ui/components/<Name>/_examples/<Name>-usage.tsx` |

- Pick a fitting `@mui/icons-material` icon for `item.tsx`.
- Import `<name>NavItem` in `web/src/app/docs/forest-ui/components/item.tsx` and add it to `children` (the list is sorted at
  runtime, so position doesn't matter).
- If the component spans several source folders (contexts, hooks, utils), add them under the page's route in
  `extraSources` in `web/scripts/libraries.ts`.
- Don't touch `web/src/gen/`; it is regenerated on dev/build.

## 3. Conventions

- TSDoc on every exported symbol, prop, and the default export (`@param`, `@returns`, `@default`).
- Follow the comment rules in CLAUDE.md: no narrating comments.
- `"use client";` on the component and on every example.

## 4. Verify

- `yarn workspace @forest/ui test`
- `yarn workspace @forest/ui build`
- `yarn workspace web typecheck`
- `yarn lint`

Report the files created, and stop so the user can review.
