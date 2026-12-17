---
name: forest-ui
description: How to use Forest UI (@forest/ui), a React component library built on Material UI. Use for any React UI work (a component, page, layout, form, dialog, hook or util) in a project that depends on @forest/ui, even in files that don't import it yet; when writing, reviewing or debugging code that imports @forest/ui; or when the user asks which @forest/ui component, hook, provider or util to use.
---

# Forest UI (`@forest/ui`)

A React 19 component library built on Material UI. A project gets it in one of two ways:

- **Submodule:** a git submodule of the forest-ui repo (listed in `.gitmodules`), whose TypeScript source the project
  imports through the `@forest/ui` alias (tsconfig `paths` plus a bundler alias).
- **npm:** the `@forest/ui` package in `node_modules`.

## Reference

Look up @forest/ui before writing code with it, rather than guessing its API from MUI:

- [references/index.md](references/index.md) names every guide and module by category. Each category links to its
  own index (`references/index/guides/<category>.md` or `references/index/api/<category>.md`) with a one-line
  summary of each, and each module's exports. Read only the categories the task needs.
- `references/guides/<category>/<Name>.md` (e.g. `guides/components/Account.md`) explains how to use a part of the
  library, with examples. Prefer a guide's examples when there is one.
- `references/api/<category>/<module>.md` (e.g. `api/components/Account.md`) has each export's import
  line, description, props or members, signatures and CSS classes.

In a submodule the reference is generated, not committed. If `references/index.md` doesn't exist, tell the user to
run `/forest-ui:init`, and until then read the TSDoc in the submodule's source instead. The npm package ships it.

## Rules

- Never edit the forest-ui submodule or the installed `@forest` packages. Changes belong upstream in the forest-ui repo.
- Import from the most specific path, e.g. `@forest/ui/components/Account` or `@forest/ui/hooks/useToggle`, not from
  `@forest/ui`. Category paths (`@forest/ui/hooks`, `@forest/ui/utils`, `@forest/ui/styles`, `@forest/ui/contexts`,
  `@forest/ui/providers`, `@forest/ui/testing`) also work.
- Modules that need an optional peer dependency are only exported from their own path, and the project must
  install that peer:

  | Import from                                                                                                         | Needs                                                                 |
  | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
  | `@forest/ui/components/AwesomeIcon`                                                                                 | `@fortawesome/fontawesome-svg-core`, `@fortawesome/react-fontawesome` |
  | `@forest/ui/components/PasswordField`                                                                               | `zxcvbn`                                                              |
  | `@forest/ui/components/PhoneField`                                                                                  | `react-international-phone`                                           |
  | `@forest/ui/contexts/blockerContext`, `hooks/useBlocker`, `providers/BlockerProvider`, `providers/DownloadProvider` | `react-router`                                                        |
  | `@forest/ui/modules/grpc`                                                                                           | `nice-grpc-web`, `nice-grpc-common`, `@tanstack/react-query`          |
  | `@forest/ui/testing/renderWithProviders`                                                                            | `@testing-library/react`                                              |

- Required peers: `react`, `react-dom`, `@mui/material`, `@mui/icons-material`, `@emotion/react`,
  `@emotion/styled`, `@emotion/cache`. Check the versions in the `peerDependencies` of `@forest/ui`'s `package.json` (`packages/forest-ui/` in the
  submodule, or `node_modules/@forest/ui/`).
- Prefer an existing @forest/ui component, hook or util over writing a new one; look it up before writing code.

## App root

Render one `AppProvider` near the root, through the adapter for the project's router. Each adapter is in its own
folder under `@forest/ui/providers/AppProvider/`:

| Router               | Adapter                     |
| -------------------- | --------------------------- |
| Next.js app router   | `NextAppProviderApp`        |
| Next.js pages router | `NextAppProviderPages`      |
| React Router         | `ReactRouterAppProvider`    |
| Remix                | `RemixAppProvider`          |
| TanStack Router      | `TanStackRouterAppProvider` |

`AppProvider` needs a `theme`. It sets up the MUI theme with CSS variables, light/dark/system colour schemes and
the router that @forest/ui components use (`useRouter`). Pass `session` and `authentication` to use `useSession`,
`useAuthentication` and the `Account` component.

## Theme

Components follow the MUI pattern: give them default props and style overrides in the MUI theme. Each component
has a `<name>Overrides` module that types its theme entry. Type them all with
`import type {} from "@forest/ui/themeCssVarsAugmentation";` in the file that creates the theme, or one at a time,
e.g.
`import type {} from "@forest/ui/components/Account/accountOverrides";`.
