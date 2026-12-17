# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Yarn 4 workspaces (`web`, `packages/*`, `tests`). A dependency more than one workspace uses has its version in
`.yarnrc.yml`'s `catalog:` and is listed as `"catalog:"`; `peerDependencies` keep their own ranges.

- `yarn lint`: `lint:es` (ESLint), `lint:prettier`, `lint:knip` and `lint:packages`; build and bundle first.
  `yarn lint:fix` fixes ESLint and Prettier issues
- `yarn lint:knip`: knip (root `knip.json`) for unused or unlisted dependencies in every workspace, plus unused files
  and exports in `web`; each workspace's `lint:knip` checks just itself
- `yarn bundle`: `yarn pack` every published package to its `package.tgz`
- `yarn lint:packages`: each published package's `lint:package`: publint, and for the libraries attw
  (`--profile node16`, on `package.tgz`) and size-limit (`.size-limit.json`)
- `yarn workspace @forest/ui build`: `tsc -b` typecheck + Vite library build to `packages/forest-ui/dist`
- `yarn workspace @forest/ui dev`: Vite watch build
- `yarn workspace @forest/geomap build` / `dev`: the same for the GeoMap library; likewise `@forest/form`
- `yarn workspace @forest/config build` / `test`: compile the config presets with `tsc`, and test them
- `yarn workspace web dev`: docs site on port 4000
- `yarn workspace web build` / `start` / `typecheck` / `lint:knip`
- `yarn workspace tests dev`: React Router playground app on port 5173
- `yarn typecheck`: typecheck every workspace that has a `typecheck` script; the libraries' also check the
  hand-written `src/**/*.d.ts` (`scripts/check-declarations.ts`), which `skipLibCheck` would hide
- `yarn test`: unit and integration tests of every library (CI runs it with coverage); `yarn workspace @forest/ui test`
  / `test:watch` / `test:coverage` for one, likewise `@forest/geomap` and `@forest/form`

The root `tests/` workspace is a manual playground app, not a test suite.

Code generation (`web/scripts/`) runs automatically from `web/next.config.ts` on every dev/build.

The docs site shows `CONTRIBUTING.md` at `/contributing` and `CHANGELOG.md` at `/changelog`
(`web/src/app/(site)/`), read when the site is built. Keep CONTRIBUTING.md's rules in step with this file.

## Code intelligence (agent-lsp)

The `agent-lsp` MCP server (configured in `.mcp.json`) runs typescript-language-server. Prefer it to grep for navigation and renames. Call `start_lsp` per language first:

| Language     | `root_dir`   | Needs                                   |
| ------------ | ------------ | --------------------------------------- |
| `typescript` | `/forest-ui` | `yarn install`; covers `.ts` and `.tsx` |

- TypeScript answers from a syntax-only server until the project loads: hover shows `any` and references come back empty. Retry after a few seconds.

## Architecture

- `packages/forest-ui` (`@forest/ui`): the React/MUI component library and the main product.
  - `src/index.ts` re-exports every folder. Each `src/**/*.{ts,tsx}` file is a separate Vite entry (`preserveModules`), shipped as ESM and CJS. Deep imports work through `exports` (`@forest/ui/components/*`, `@forest/ui/modules/*`, `@forest/ui/icons`).
  - Both libraries build with `scripts/vite.library.ts`: ESM to `dist/esm` (`.mjs`), CJS to `dist/cjs` (`.cjs`), each
    with its own declarations (`.d.mts` / `.d.cts`, extensions added to relative imports) and declaration maps.
    Every `exports` entry nests `types` under `import` and `require`. Hand-written `.d.ts` files are copied in.
  - Peer deps (MUI, emotion, routers, etc.) are externalised. Don't bundle them.
  - The library never changes built-ins: helpers are plain functions (`utils/strings`, `utils/numbers`,
    `utils/collections`).
  - Router-agnostic: `providers/AppProvider/` has adapters for Next (app and pages), React Router, Remix, and TanStack Router, all built on `RouterProvider` / `routerContext`.
  - Components follow the MUI pattern: `Component.tsx`, `index.ts`, `*Classes.ts`, `*Overrides.d.ts` (theme augmentation).
- `packages/forest-geomap` (`@forest/geomap`): the Leaflet-based GeoMap library. Same layout and build as `@forest/ui`, which it depends on; Leaflet and react-leaflet are required peers, protomaps-leaflet optional. Leaflet reads `window` on import, so consumers must render it client-side only.
- `packages/forest-form` (`@forest/form`): react-hook-form fields on `@forest/ui` (issue #103). Same layout and build as
  `@forest/geomap`; `react-hook-form` is a required peer. Every `Form*` field is built on `FormFieldController`
  (`components/FormController`): a `FormController` (binding, `FormField` layout: `InfoLabel`, `<label>`, `FormHelperText`) or,
  with `disableController`, a `FormField` fed from props. `severity` (`error`/`warning`/`info`/`success`) colours the
  field: an RHF error forces `error`, else the form's severity store, kept per `control` (`useFormSeverity`,
  `useFieldSeverity(name, control)`; no provider), else the prop.
- `packages/forest-config` (`@forest/config`): presets for consumers' configs (`eslint`, `prettier`, `knip`, `tsconfig/*`,
  `vite`, `vitest`), each documented on the docs site with the reason for its options. Built with `tsc` to `dist/`,
  ESM only; the presets' tools are optional peers. Submodule consumers have no build and import `src/` by path.
- `packages/forest-ui-claude` (`@forest/ui-claude`): the `forest-ui` Claude Code plugin for consumers of `@forest/ui`,
  `@forest/geomap` and `@forest/form`, who get it with the libraries: from their forest-ui submodule, or as the `@forest/ui-claude` npm package.
  `scripts/connect.ts` (the package's `forest-ui-claude` bin) registers the plugin's folder as a local marketplace and
  installs it, which Claude Code loads in place; `--plugin-dir` also works. Its skills must only state what holds in
  that version, for both kinds of install.
  - Its API reference (`skills/*/references/`) is generated by `scripts/generatePluginDocs.ts`, which reuses
    `web/scripts` to document the libraries, and is gitignored. Submodule consumers generate it with `/forest-ui:init`
    (or the connect script), running that script with their own `tsx`, so it and everything it imports may only use
    `typescript` and Node built-ins. Never commit generated files.
  - `yarn workspace @forest/ui-claude build` typechecks, compiles the hooks and connect script to `dist/`, generates the
    reference and copies the changelog: what the npm package ships (`files`), all gitignored. Node can't run
    TypeScript inside `node_modules`, so `hooks.json` runs `dist/` when present, else the `.ts` hooks.
  - The hooks (`hooks/*.ts`) run in consumer projects through Node's type stripping (Node 22.18+): only Node
    built-ins, with `.ts` extensions, and erasable syntax only (`erasableSyntaxOnly`). Their logic is in
    `hooks/lib/`; `locate.ts` finds the libraries from the project, not from the plugin's folder. Tests sit next to
    the file they test; shared helpers are in `tests/utils/`.
  - `scripts/sync-versions.ts` keeps `.claude-plugin/plugin.json`'s version in step with the packages.
- `web`: Next.js documentation site using the app router and MDX. `~/*` maps to `web/src`.
  - A route's `_components/` holds only what its own page, layout or `content.mdx` uses; anything shared by more than
    one route goes in `web/src/components/`, grouped by folder and named `<Group><Thing>` (`docs/DocsFooter`,
    `menu/MenuDocs`, `reference/ReferencePage`, `site/SiteNavBar`; home page showcases `Showcase<Product>`).
    Route handlers live under `web/src/app/api/` (search indexes at `/api/search/<library id>` and `/api/search/guides`).
  - Each library has its own docs dashboard (own `layout.tsx`, sidebar, and search) under `web/src/app/docs/<library>/`: `forest-ui`, `forest-geomap`, `forest-form`, `forest-config`. A switcher in the title moves between them (`~/constants/links.tsx`).
  - Docs pages live under `web/src/app/docs/<library>/<category>/<Name>/` with `page.tsx`, `item.tsx`, `content.mdx`,
    `_examples/`, and an `illustration.tsx` for the contents cards, drawn with
    `~/components/contents/ContentsIllustration`'s frame and `ink` palette (theme variables only). Each library's `item.tsx` builds its navigation with `createDocsLibrary`.
  - Pages are written in MDX: the prose goes in a `content.mdx` next to a small `page.tsx` that exports `metadata` and
    `docsPage(Content)`. A `page.mdx` can't export `metadata`, because `@next/mdx` compiles MDX outside the server layer. The
    plugin's generator turns each `content.mdx` into a markdown guide with `packages/forest-ui-claude/scripts/mdxToMarkdown.ts`, so JSX must
    be block-level (on its own lines), and every component used needs a mapping there; it fails on any other.
    `web/mdx-components.tsx` styles the markdown and provides, without an import, `Alert` (with a `title` prop) and
    `SiteOnly`, for content with no markdown equivalent (e.g. interactive demos), which the guides leave out.
  - `web/src/gen/` is generated output (API reference and dependency tables of `@forest/ui`, `@forest/geomap` and `@forest/form`,
    the migration planner's releases and guides, and each API page's recent changes: the changelog entries whose
    commits changed the module's sources, from `commitFiles.json`, which `gen:commits` writes from git for the Docker
    build, or by name without it). Don't edit it by hand. Libraries are configured in `web/scripts/libraries.ts`, including `extraSources` mapping source files to guide pages.
  - Migration guides: every release of `@forest/ui` and `@forest/geomap` after their `firstRelease` (`libraries.ts`) has
    `docs/<library>/migration/<version>/content.mdx` (Breaking changes / Deprecations / Worth adopting; Breaking changes lists only commits marked breaking), drafted by
    `yarn workspace web seed:migration <library folder> <version>`. The planner (`docs/<library>/migration`) shows
    a missing one's changelog entries, and a guide ahead of its release as "next"; a guide for a past version that
    isn't a release fails the build.
  - GeoMap examples import Leaflet, which reads `window`, so pages load them through a client-only `next/dynamic` module.
  - `import X from "./_examples/Name?example"` gives a component that renders the example in a `CodePreview` with its
    source (`web/loaders/exampleLoader.ts`); use `<X />` on its own line. `?raw` imports give just the source.
- `tests`: imports `@forest/ui`, `@forest/geomap` and `@forest/form` from source through Vite aliases, so changes show up without a library build.
- The root `tsconfig.json` maps `@forest/ui`, `@forest/geomap` and `@forest/form` to their `src` folders.

## Testing

Vitest with React Testing Library and jsdom, configured per library in `packages/<library>/vitest.config.ts`. Coverage
thresholds there fail `test:coverage` and the CI run when coverage drops; raise them as coverage grows. The rules
below apply to every library; paths say `forest-ui`, read `forest-geomap` or `forest-form` for the others.

- Unit tests sit next to the file they test: `Foo.test.ts(x)`. A tested script lives in its own folder with an
  `index.ts`, the script and its tests, like components do; also export it from the category `index.ts`.
- Every category of every library (`components`, `contexts`, `hooks`, `modules`, `providers`, `styles`, `utils`, and
  `testing` in `@forest/ui`) has a
  `./<category>/*` export to `*/index`, so a deep import such as `@forest/ui/utils/coordinates` survives the move into a
  folder, and every script is already in its own folder. `*` can span folders: the `AppProvider` adapters each have a
  folder under `providers/AppProvider/`, so `@forest/ui/providers/AppProvider/NextAppProvider` resolves. A new category
  needs the same export, and all its files in folders, before the release that adds it.
- The docs generator (`web/scripts/library.ts`) reads these exports to show folder import paths, at any depth, so a
  new category export needs no change there.
- Every component file (a PascalCase `.tsx` under `src/components`) has a `.test.tsx` next to it that calls
  `expectNoA11yViolations` for each state that renders different markup; `tests/accessibility.test.ts` fails when one
  doesn't. Fix a violation in the component, not by excluding the rule.
- `src/themeCssVarsAugmentation.d.ts` imports every component's `*Overrides.d.ts`; `tests/themeAugmentation.test.ts`
  fails when one is missing.
- Integration tests live in `packages/forest-ui/tests/` and import only from `../src`, as a consumer would. Modules left
  out of the barrel because they need an optional peer (e.g. `BlockerProvider`, `useBlocker`) are imported by their path
  under `../src`, matching the consumer's deep import. Use them for
  behaviour that spans several units, such as a provider with its hooks and components.
- Shared helpers live in `packages/forest-ui/tests/utils/`, outside `src`, because every file in `src` is a build entry.
  `setup.ts` loads jest-dom and stubs `matchMedia` and `ResizeObserver`; `render.tsx` wraps
  `renderWithProviders` (MUI theme and a stub router) and `createTestRouter` from `src/testing/`, the published
  helpers for consumers' tests, which need the optional `@testing-library/react` peer and stay out of the barrel. `axe.ts` (in every library) has
  `expectNoA11yViolations`, which runs axe (`vitest-axe`) over the whole body, portals included, without the rules
  jsdom can't evaluate (`color-contrast`) or an isolated render can't meet (landmarks, page heading).
- GeoMap's `setup.ts` also loads `fake-indexeddb` for the offline tile store, and stubs `createSVGRect` so Leaflet draws
  shapes with SVG (jsdom can't draw on a canvas). Its `render.tsx` has `renderWithProviders` (theme only) and
  `renderMap`, which renders inside a `GeoMap` and returns `geoMap()` to read the map state. Mock `fetch` and
  `protomaps-leaflet` in the tests that need them.
- Form's `tests/utils/form.tsx` has `renderForm(fields, useFormOptions, renderOptions)`, which renders fields in a
  react-hook-form form inside its `FormProvider` and returns `form()` for its methods (`trigger`, `getValues`, `setFocus`).
- Import `describe`/`it`/`expect` from `vitest`; there are no globals. `tsconfig.app.json` includes the tests, so the
  build typechecks them, and the JSDoc lint rules apply to them too.
- Every workspace must resolve the same React. Two copies (e.g. one workspace pinning another version) make every test
  that renders MUI fail with "Invalid hook call".
- Test-only changes need no TSDoc or docs-site update.

## Conventions

- Document every change to `packages/*` in two places: inline (TSDoc) and on the docs site in `web`.
- Add or update tests for every behaviour change to `packages/forest-ui`, `packages/forest-geomap` or `packages/forest-form`
  (see Testing). The
  `new-component` skill scaffolds a component's tests in `@forest/ui` or `@forest/geomap`.
- Branch off `release`; PRs target `release`. Commits must follow Conventional Commits; see `commitlint.config.ts` for the allowed types, which include `ignore`, `wip`, and `rebase`. Husky runs commitlint and lint-staged (prettier + eslint --fix).
- Commit scopes: `forest-ui`, `forest-geomap`, `forest-form`, `forest-config`, `forest-ui-claude` or `web`, for the package the change is mainly about. Omit the scope for changes outside them (root config, `.claude/`, `tests/`, CI). `release` is reserved for semantic-release.
- Mark changes that break consumers of a published package with a `BREAKING CHANGE:` footer (or `!` after the type/scope, e.g. `feat(forest-ui)!:`); semantic-release maps it to a major release. Every other type is a patch, except `feat` (minor) and `ignore`, which makes no release and is left out of the changelog.
- semantic-release handles versioning and the changelog. Don't bump versions by hand. Before its release commit and
  tag, it publishes `@forest/ui`, `@forest/geomap`, `@forest/form`, `@forest/config` and `@forest/ui-claude` (every non-private workspace) to
  the npm registry (`https://registry.npmjs.org/`, set in each `publishConfig` and in `.yarnrc.yml`),
  with the token from the `NPM_TOKEN` secret; `develop` releases go out under the `develop` tag.
  It only publishes when `PUBLISH` is `true` (the CI workflow's `publish` input, off by default); unset or anything else
  releases without publishing. Keep any new workspace that mustn't be published `private`. The config is
  `release.config.ts`; its local plugin `scripts/semantic-release-github.ts` then creates the GitHub release from
  `GITHUB_TOKEN` (`contents: write`), and skips it with a warning when the token isn't set. Node runs it by stripping
  types: Node built-ins and erasable syntax only.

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
