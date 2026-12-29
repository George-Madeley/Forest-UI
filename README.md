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

CI only publishes the packages to npmjs.org when the workflow's `publish` input is ticked. To publish a release that was made without it, run this with an npm token in `NPM_TOKEN`:

```bash
git fetch --tags
NPM_TOKEN=<npm token> yarn publish:tag v2.1.0
```

It builds the tag in a temporary git worktree and publishes every non-private workspace from there. A prerelease tag such as `v2.1.0-develop.1` goes out under its channel (`develop`); any other under `latest`. Pass `--dist-tag <name>` to choose one, or `--dry-run` to pack the packages without publishing.

## Documentation

The repo comes with a custom made documentation website which can be found here: [Documentation](https://github.com/George-Madeley/Forest-UI)

## Support

For support, contact [George Madeley](mailto:george.madeley@outlook.com) or create an issue on the [GitHub repository](https://github.com/George-Madeley/Forest-UI/issues). To contribute, please follow the [Contributing Guidelines](./CONTRIBUTING.md)

## License

[MIT](./LICENSE) © George Madeley
