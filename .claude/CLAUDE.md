# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Yarn 4 workspaces (`web`, `packages/*`, `tests`).

- `yarn lint` / `yarn lint:fix`: ESLint + Prettier for the whole repo
- `yarn workspace @forest/ui build`: `tsc -b` typecheck + Vite library build to `packages/forest-ui/dist`
- `yarn workspace @forest/ui dev`: Vite watch build
- `yarn workspace @forest/geomap build` / `dev`: the same for the GeoMap library
- `yarn workspace web dev`: docs site on port 4000
- `yarn workspace web build` / `start` / `typecheck` / `knip`
- `yarn workspace tests dev`: React Router playground app on port 5173
- `yarn test`: unit and integration tests of every library (CI runs it with coverage); `yarn workspace @forest/ui test`
  / `test:watch` / `test:coverage` for one, likewise `@forest/geomap`

The root `tests/` workspace is a manual playground app, not a test suite.

The `gen:lib`/`gen:deps`/`gen:learn` scripts in CONTRIBUTING.md no longer exist. Code generation
(`web/scripts/`) runs automatically from `web/next.config.ts` on every dev/build.

## Code intelligence (agent-lsp)

The `agent-lsp` MCP server (configured in `.mcp.json`) runs typescript-language-server. Prefer it to grep for navigation and renames. Call `start_lsp` per language first:

| Language     | `root_dir`   | Needs                                   |
| ------------ | ------------ | --------------------------------------- |
| `typescript` | `/forest-ui` | `yarn install`; covers `.ts` and `.tsx` |

- TypeScript answers from a syntax-only server until the project loads: hover shows `any` and references come back empty. Retry after a few seconds.

## Architecture

- `packages/forest-ui` (`@forest/ui`): the React/MUI component library and the main product.
  - `src/index.ts` re-exports every folder. Each `src/**/*.{ts,tsx}` file is a separate Vite entry (`preserveModules`), shipped as ESM and CJS. Deep imports work through `exports` (`@forest/ui/components/*`, `@forest/ui/modules/*`, `@forest/ui/icons`).
  - Peer deps (MUI, emotion, routers, etc.) are externalised. Don't bundle them.
  - `src/utils/overrides/` adds global prototype extensions (`String.prototype.toTitleCase`, `Object.explicitEntries`, `Number.clamp`, ...) and is imported for its side effects. `package.json` lists it in `sideEffects` and exports it as `@forest/ui/overrides`; keep both when moving it.
  - Router-agnostic: `providers/AppProvider/` has adapters for Next (app and pages), React Router, Remix, and TanStack Router, all built on `RouterProvider` / `routerContext`.
  - Components follow the MUI pattern: `Component.tsx`, `index.ts`, `*Classes.ts`, `*Overrides.d.ts` (theme augmentation).
- `packages/forest-geomap` (`@forest/geomap`): the Leaflet-based GeoMap library. Same layout and build as `@forest/ui`, which it depends on; Leaflet and react-leaflet are required peers, protomaps-leaflet optional. Leaflet reads `window` on import, so consumers must render it client-side only.
- `packages/forest-ui-claude` (`@forest/ui-claude`): the `forest-ui` Claude Code plugin for consumers of `@forest/ui` and
  `@forest/geomap`. It is committed as-is, and consumers load it from their forest-ui submodule with
  `--plugin-dir <submodule>/packages/forest-ui-claude`, so it always matches their library version. Its skills must
  only state what holds in that version. `scripts/sync-versions.ts` keeps `.claude-plugin/plugin.json`'s version in
  step with the packages.
- `web`: Next.js documentation site using the app router and MDX. `~/*` maps to `web/src`.
  - Each library has its own docs dashboard (own `layout.tsx`, sidebar, and search) under `web/src/app/docs/<library>/`: `forest-ui`, `forest-geomap`. A switcher in the title moves between them (`~/constants/libraries.tsx`).
  - Docs pages live under `web/src/app/docs/<library>/<category>/<Name>/` with `page.tsx`, `item.tsx`, and `_examples/`. Each library's `item.tsx` builds its navigation with `createDocsLibrary`.
  - `web/src/gen/` is generated output (API reference and dependency tables of `@forest/ui` and `@forest/geomap`). Don't edit it by hand. Libraries are configured in `web/scripts/libraries.ts`, including `extraSources` mapping source files to guide pages.
  - GeoMap examples import Leaflet, which reads `window`, so pages load them through a client-only `next/dynamic` module.
  - Webpack supports `?raw` imports for showing example source.
- `tests`: imports `@forest/ui` and `@forest/geomap` from source through Vite aliases, so changes show up without a library build.
- The root `tsconfig.json` maps `@forest/ui` and `@forest/geomap` to their `src` folders.

## Testing

Vitest with React Testing Library and jsdom, configured per library in `packages/<library>/vitest.config.ts`. Coverage
thresholds there fail `test:coverage` and the CI run when coverage drops; raise them as coverage grows. The rules
below apply to both libraries; paths say `forest-ui`, read `forest-geomap` for GeoMap.

- Unit tests sit next to the file they test: `Foo.test.ts(x)`. A tested script lives in its own folder with an
  `index.ts`, the script and its tests, like components do; also export it from the category `index.ts`.
- Every category of both libraries (`components`, `contexts`, `hooks`, `modules`, `providers`, `styles`, `utils`) has a
  `./<category>/*` export to `*/index`, so a deep import such as `@forest/ui/utils/coordinates` survives the move into a
  folder, and every script is already in its own folder. `*` can span folders: the `AppProvider` adapters each have a
  folder under `providers/AppProvider/`, so `@forest/ui/providers/AppProvider/NextAppProvider` resolves. A new category
  needs the same export, and all its files in folders, before the release that adds it.
- The docs generator (`web/scripts/library.ts`) reads these exports to show folder import paths, at any depth, so a
  new category export needs no change there.
- Integration tests live in `packages/forest-ui/tests/` and import only from `../src`, as a consumer would. Modules left
  out of the barrel because they need an optional peer (e.g. `NotiProvider`, `useNoti`) are imported by their path
  under `../src`, matching the consumer's deep import. Use them for
  behaviour that spans several units, such as a provider with its hooks and components.
- Shared helpers live in `packages/forest-ui/tests/utils/`, outside `src`, because every file in `src` is a build entry.
  `setup.ts` loads jest-dom and `overrides.ts` and stubs `matchMedia` and `ResizeObserver`; `render.tsx` has
  `renderWithProviders` (MUI theme and a stub router) and `createTestRouter`.
- GeoMap's `setup.ts` also loads `fake-indexeddb` for the offline tile store, and stubs `createSVGRect` so Leaflet draws
  shapes with SVG (jsdom can't draw on a canvas). Its `render.tsx` has `renderWithProviders` (theme only) and
  `renderMap`, which renders inside a `GeoMap` and returns `geoMap()` to read the map state. Mock `fetch` and
  `protomaps-leaflet` in the tests that need them.
- Import `describe`/`it`/`expect` from `vitest`; there are no globals. `tsconfig.app.json` includes the tests, so the
  build typechecks them, and the JSDoc lint rules apply to them too.
- Every workspace must resolve the same React. Two copies (e.g. one workspace pinning another version) make every test
  that renders MUI fail with "Invalid hook call".
- Test-only changes need no TSDoc or docs-site update.

## Conventions

- Document every change to `packages/*` in two places: inline (TSDoc) and on the docs site in `web`.
- Add or update tests for every behaviour change to `packages/forest-ui` or `packages/forest-geomap` (see Testing). The
  `new-component` skill scaffolds a component's tests in either library.
- Branch off `release`; PRs target `release`. Commits must follow Conventional Commits; see `commitlint.config.ts` for the allowed types, which include `breaking`, `wip`, and `rebase`. Husky runs commitlint and lint-staged (prettier + eslint --fix).
- Commit scopes: `forest-ui`, `forest-geomap`, `forest-ui-claude` or `web`, for the package the change is mainly about. Omit the scope for changes outside them (root config, `.claude/`, `tests/`, CI). `release` is reserved for semantic-release.
- Use the `breaking` type for changes that break consumers of a published package; semantic-release maps it to a major release. Every other type is a patch, except `feat` (minor).
- semantic-release handles versioning and the changelog. Don't bump versions by hand.

## Response style

Be concise and minimize token usage.

- Use short answers
- Prefer bullet points
- No preamble or summaries
- No explanations unless explicitly requested
- Keep responses under 150 tokens if possible

## Type assertions

- NEVER cast through `unknown` (`x as unknown as T`), in source or tests.
- Try `satisfies T` first. If that fails, try `as T`.
- If neither compiles, the approach is wrong: find a different solution rather than forcing the type.

## Code comments

Comment sparingly. A comment must explain something the code cannot say itself.

- Default to none. Most code needs no comment; a good name usually beats one.
- Write a comment only for: a non-obvious _why_, a workaround for an external
  bug/quirk (name it), an invariant a caller must uphold, or a genuinely subtle
  algorithm.
- Never narrate _what_ the code does, restate the identifier, or describe UI
  layout/styling that is visible in the JSX/CSS.
- No history: no "changed to…", "previously…", "moved here from…", no rationale
  for the alternative that was rejected. That belongs in the commit message.
- One or two lines. Do not write essays or multi-paragraph block comments.
- Match the density of the surrounding file — but when in doubt, write less.
- Leave existing comments alone unless the change makes them wrong.
