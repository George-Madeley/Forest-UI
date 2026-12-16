# Contributing

This guide is for developers working on this repository: the `@forest/ui`, `@forest/geomap` and `@forest/form` libraries,
the `forest-ui` Claude Code plugin and the docs site. It is also shown on the docs site.

## Getting started

Clone the repository with its submodules, then install the dependencies with Yarn 4:

```sh
git clone --recurse-submodules https://github.com/George-Madeley/Forest-UI.git
cd forest-ui
corepack enable
yarn install
```

If you cloned without `--recurse-submodules`, run `git submodule update --init --recursive`. If `yarn --version` shows
1.22, `corepack enable` switches it to the version in `package.json`.

Create your branch off `release`, and open your pull request against `release`.

## Repository layout

| Folder                      | What it holds                                                                  |
| --------------------------- | ------------------------------------------------------------------------------ |
| `packages/forest-ui`        | `@forest/ui`, the React and MUI component library                              |
| `packages/forest-geomap`    | `@forest/geomap`, the Leaflet map library built on `@forest/ui`                |
| `packages/forest-form`      | `@forest/form`, react-hook-form fields built on `@forest/ui`                   |
| `packages/forest-config`    | `@forest/config`, shared config presets for apps                               |
| `packages/forest-ui-claude` | `@forest/ui-claude`, the Claude Code plugin for apps that use the libraries    |
| `web`                       | The Next.js docs site                                                          |
| `tests`                     | A React Router playground that imports the libraries from source (not a suite) |

## Development

```sh
yarn workspace @forest/ui dev        # rebuild @forest/ui on change
yarn workspace @forest/ui build      # typecheck and build @forest/ui
yarn workspace @forest/geomap build  # the same for @forest/geomap
yarn workspace @forest/form build    # and for @forest/form
yarn workspace web dev            # docs site on http://localhost:4000
yarn workspace tests dev          # playground on http://localhost:5173
yarn typecheck                    # typecheck every workspace, and the libraries' hand-written .d.ts
yarn bundle                       # pack every published package, after a build
yarn lint                         # every lint below, after a bundle; yarn lint:fix to fix
yarn lint:es                      # ESLint
yarn lint:prettier                # Prettier
yarn lint:knip                    # unused and unlisted dependencies, with knip
yarn lint:packages                # publint, attw and size-limit on the packed packages
yarn test                         # every library's tests
```

Both libraries build with the shared `scripts/vite.library.ts`: ESM and CJS, each with its own declarations
(`.d.mts` / `.d.cts`). `yarn lint:packages` checks the packages as published: `publint`, `attw` for Node 16 resolution,
and `size-limit` against each library's `.size-limit.json`. Raise a budget only for growth you meant.

A dependency more than one workspace uses gets its version once, in the `catalog:` of `.yarnrc.yml`, and each
workspace lists it as `"catalog:"`. Publishing replaces it with the range. `peerDependencies` keep their own ranges,
which are what consumers may install.

The docs site generates its API reference and dependency tables (`web/src/gen/`) every time it starts or builds, so
there is no separate generate step.

## Code rules

### TypeScript

- Never cast through `unknown` (`x as unknown as T`), in source or in tests.
- Try `satisfies T` first, then `as T`. If neither compiles, the approach is wrong: find another one rather than
  forcing the type.
- Don't add `any`, or a non-null assertion (`!`) on a value that can be missing. Check data from outside (fetch
  responses, storage, URL parameters) before using it.

### Files and folders

- One React component per file. A component's styled parts (`styled(...)`) can sit in its file; any other component,
  however small, gets its own file. Tests and docs examples are exempt.
- Every script lives in its own folder with an `index.ts`, next to its tests, and is exported from its category's
  `index.ts` (`components`, `contexts`, `hooks`, `modules`, `providers`, `styles`, `utils`, and `testing` in `@forest/ui`).
- A component follows the MUI pattern: `Component.tsx`, `index.ts`, `componentClasses.ts` and
  `componentOverrides.d.ts`. It reads its theme props with `useThemeProps` under its `Atl<Name>` name, and lists the
  same slots in its classes interface, its `generateUtilityClasses` array and `ComponentNameToClassKey`.
  `src/themeCssVarsAugmentation.d.ts` imports every `*Overrides.d.ts`; `tests/themeAugmentation.test.ts` fails when
  one is missing.
- Contexts are created in `contexts/`, the hooks that read them live in `hooks/`, and their providers in `providers/`.

### Libraries

- Never change built-ins. Helpers are plain functions (`utils/strings`, `utils/numbers`, `utils/collections`).
- Peer dependencies (MUI, Emotion, routers, Leaflet) stay external: never bundle them.
- Import MUI by path (`@mui/material/Button`), not from the package root.
- Components never import a router (`next/*`, `react-router`, `@tanstack/react-router`, `@remix-run/*`). Only the
  `AppProvider` adapters may; components use `routerContext`.
- Files that use hooks, state, context or browser APIs start with `"use client";`. Nothing reads `window`, `document`,
  `localStorage` or `navigator` at module top level or during render.
- Use native or MUI controls, give icon-only controls an accessible name, and take colours from the theme palette so
  they work in dark mode.
- Clean up every listener, timer, subscription and stream when the component unmounts: apps stay open for hours.

### Comments

Comment sparingly: a comment must say something the code can't.

- Most code needs none; a good name usually beats one.
- Write one only for a non-obvious _why_, a workaround for an external bug (name it), an invariant a caller must
  uphold, or a genuinely subtle algorithm.
- Never narrate what the code does, restate a name, or describe layout visible in the JSX.
- No history ("changed to…", "previously…"): that belongs in the commit message.
- Keep it to one or two lines.

TSDoc is separate: every export, prop and default is documented (`@default` matching the code), and ESLint's JSDoc
rules apply to tests too.

### Generated files

Never commit generated output. Add it to `.gitignore` and provide the command or script that generates it. This
covers `web/src/gen/`, the libraries' `dist/` and the plugin's `references/`.

## Documentation

Document every change to `packages/*` in two places: in TSDoc, and on the docs site under
`web/src/app/docs/<library>/`. Test-only changes need neither.

- A docs page lives in `web/src/app/docs/<library>/<category>/<Name>/`, with `page.tsx`, `item.tsx`, `content.mdx`,
  `_examples/` and an `illustration.tsx` drawn with `~/components/contents/ContentsIllustration` and its `ink`
  palette. Register its `item.tsx` in its category's `item.tsx`.
- Write the prose in `content.mdx`; `page.tsx` only exports `metadata` and `docsPage(Content)`.
- Put JSX on its own lines, never inside a paragraph: the plugin turns each page into a markdown guide, and every
  component a page uses needs a mapping in `packages/forest-ui-claude/scripts/mdxToMarkdown.ts`.
- Show an example with `import Example from "./_examples/Name?example"` and `<Example />` on its own line.
- GeoMap examples import Leaflet, which reads `window`, so load them through a client-only `next/dynamic` module.
- Map a source file that its page's folder doesn't match (e.g. a context documented on its hook's page) in
  `extraSources` in `web/scripts/libraries.ts`. The same mapping lists, at the foot of each page, the changelog
  entries whose commits changed its sources ("Recent changes"); entries that touch more than three pages are left
  out. CI runs `yarn workspace web gen:commits` before the image build, as the image has no git history.

### Migration guides

Every release of `@forest/ui` and `@forest/geomap` after their first has a migration guide in
`web/src/app/docs/<library>/migration/<version>/content.mdx`, which the upgrade planner and the plugin's
`/forest-ui:upgrade` read. Write it with the changes, under the version they will ship in:

- `yarn workspace web seed:migration <library folder> <version>` (e.g. `forest-ui 3.1.0`) drafts it from the
  changelog, or for an unreleased version from the commits since the last release. Then replace its `TODO`s.
- Sections, each only when it has something: `## Breaking changes` (a `###` per change, with before and after code),
  `## Deprecations` and `## Worth adopting`. A release with nothing to do says "No changes required".
- Breaking changes lists only the commits marked breaking (a `BREAKING CHANGE:` footer or `!`), as semantic-release
  only makes a major release for those. Mark every breaking commit, so the guide and the version agree.
- Until the release is out, the guide shows as "next". A release without a guide shows its changelog entries in
  the planner, and the build warns about it.

## Testing

`@forest/ui`, `@forest/geomap` and `@forest/form` are tested with [Vitest](https://vitest.dev) and
[React Testing Library](https://testing-library.com/docs/react-testing-library/intro). CI runs every library's
tests with coverage before the build. A failing test, or coverage below the thresholds in a library's
`vitest.config.ts`, stops the pipeline.

```sh
yarn test                              # every library's tests
yarn workspace @forest/ui test            # run once
yarn workspace @forest/ui test:watch      # re-run on change
yarn workspace @forest/ui test:coverage   # coverage report in packages/forest-ui/coverage
```

The same scripts exist for `@forest/geomap` and `@forest/form`.

- **Unit tests** sit next to the file they test, as `Name.test.ts(x)`.
- **Integration tests** live in the library's `tests/` folder (e.g. `packages/forest-ui/tests/`) and import only from
  `../src`, as a consumer of the library would.
- **Helpers** live in the library's `tests/utils/`, outside `src`, because every file in `src` is a build entry. The
  exception is `@forest/ui`'s `src/testing/`, helpers published for apps' tests, which `tests/utils/render.tsx` wraps. Use
  `renderWithProviders` from `render.tsx` to render inside an MUI theme (and, in `@forest/ui`, a stub router). In
  `@forest/geomap`, `renderMap` renders inside a `GeoMap`; in `@forest/form`, `renderForm` renders fields in a
  react-hook-form form inside its `FormProvider`.
- **Accessibility**: every component's test calls `expectNoA11yViolations` for each state that renders different
  markup (open, disabled, error). Fix a violation in the component, not by excluding the rule.
- Import `describe`, `it` and `expect` from `vitest`; there are no globals.

Add or update tests with every behaviour change. The `new-component` Claude Code skill scaffolds a component with its
tests.

## Commits

Commits follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/#summary), checked by commitlint
(`commitlint.config.ts`) when you commit.

- **Scopes**: `forest-ui`, `forest-geomap`, `forest-form`, `forest-config`, `forest-ui-claude` or `web`, for the package the change
  is mainly about. Leave the scope out for changes outside them (root config, `.claude/`, `tests/`, CI). `release` is reserved
  for semantic-release.
- **Types**: `feat` makes a minor release and `ignore` makes none and is left out of the changelog. Every other type
  (`fix`, `docs`, `refactor`, `test`, ...) makes a patch release.
- **Breaking changes**: mark a change that breaks consumers of a published package with a `BREAKING CHANGE:` footer,
  or `!` after the type or scope (`feat(forest-ui)!:`). It makes a major release. Only mark what a released version had:
  changing something that hasn't been released yet isn't breaking.
- Write the body to say why, as well as what, and wrap it at 80 characters.

**Note:** VS Code's Source Control panel only shows an error when commitlint rejects a message. Commit from the
command line to see why.

## Linting and formatting

When you commit, Husky runs commitlint on the message and lint-staged (Prettier, then ESLint with `--fix`) on the
staged files. A commit that fails either is rejected. Run `yarn lint` to check the whole repo; it also lints the packed
packages, so build the libraries and run `yarn bundle` first.

## Pull requests

- Target `release`, and fill in the pull request template: overview, type of change, changes made, tests conducted,
  and the migration for a breaking change.

## Releases

semantic-release versions the packages and writes `CHANGELOG.md` from the commits, so never bump a version or edit
the changelog by hand. With the CI workflow's `publish` input set, it publishes `@forest/ui`, `@forest/geomap`,
`@forest/form`, `@forest/config` and `@forest/ui-claude` to the npm registry. Keep a new workspace that mustn't be published `private`.

The docs site is deployed from the release tag, which already holds that release's changelog, so the site's changelog
page always matches the deployed version.

## Website

The docs site is a Next.js app in `web`, using the app router and MDX.

```sh
yarn workspace web dev     # development, with hot reload, on port 4000
yarn workspace web build   # production build
yarn workspace web start   # serve the build
```

Look at the existing pages to see how the contents pages, bottom navigation, sidebar and dependency tables work.

- A route's `_components/` holds only components that its own `page.tsx`, `layout.tsx` or `content.mdx` use. A
  component used by more than one route goes in `web/src/components/`.
- `web/src/components/` is grouped by folder, and each component is named after its folder, then what it is:
  `docs/DocsFooter`, `menu/MenuDocs`, `reference/ReferencePage`, `site/SiteNavBar`, `toc/TocHeading`. Only generic
  pieces such as `NextLink` sit at the top. The home page's showcases are named the same way, `Showcase<Product>.tsx`.
- Route handlers live under `web/src/app/api/`, e.g. the search indexes at `/api/search/<library id>` and
  `/api/search/guides`.

To build and run the deployed image:

```sh
docker build -f Dockerfile.deploy -t forest/ui:latest .
docker compose up
```

## Claude Code

- `.claude/CLAUDE.md` holds the instructions Claude Code follows in this repo. Update it when you learn something it
  should know.
- `packages/forest-ui-claude` is the plugin shipped to apps that use the libraries. Its skills must only say what holds
  in that version.

## Auditing

To audit the dependencies:

```sh
yarn npm audit --all --recursive
```

More options are in the [Yarn docs](https://yarnpkg.com/cli/npm/audit). The audit doesn't fix anything, and
[`yarn-audit-fix`](https://www.npmjs.com/package/yarn-audit-fix) doesn't work with Yarn 4
([issue](https://github.com/antongolub/yarn-audit-fix/issues/360)), so fix vulnerabilities by hand.

npm can also audit and fix, though it has caused errors:

```sh
npm i --package-lock-only
rm -rf yarn.lock
npm audit fix
yarn import
rm -rf package-lock.json
```
