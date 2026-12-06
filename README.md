<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/forest-ui-logo-dark.png" />
  <img src="./assets/forest-ui-logo.png" alt="Forest UI" width="100%" />
</picture>

## Introduction

Forest UI is a developer-first React component library for web apps that expands on the [MUI](https://mui.com/) library. Each component and function designed with TypeScript safety in-mind, easy installation with Git Submodule or NPM (TBD), and thoroughly documented with interactive examples.

## Installation

To build from source, clone the repo and run the following:

```bash
  yarn install
  yarn build
```

## Publishing a release by hand

CI only publishes the packages to npmjs.org when the workflow's `publish` input is ticked. To publish a release that was made without it, check out its tag (e.g. `v2.1.0`) and publish from there:

```bash
git worktree add ../pub <tag> && cd ../pub
yarn install --immutable
yarn workspaces foreach -Ap --topological-dev --exclude web run build
cp CHANGELOG.md packages/forest-ui-claude/
NPM_TOKEN=<npm token> \
  yarn workspaces foreach -A --no-private --topological npm publish --tolerate-republish --tag latest
cd - && git worktree remove ../pub
```

For a `develop` prerelease, use `--tag develop` instead of `--tag latest`.

## Documentation

The repo comes with a custom made documentation website which can be found here: [Documentation](https://github.com/George-Madeley/Forest-UI)

## Support

For support, contact [George Madeley](mailto:george.madeley@outlook.com) or create an issue on the [GitHub repository](https://github.com/George-Madeley/Forest-UI/issues). To contribute, please follow the [Contributing Guidelines](./CONTRIBUTING.md)
