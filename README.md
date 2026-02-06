<h1 style="font-size: 100px; display:flex;line-height:1.33;color:#27732c;gap:20px;font-family:Arial;font-weight:200;width:100%;justify-content:center">Forest
  <img src="./assets/forest-ui.png" alt="Logo" width="110px" height="110px" />
</h1>

## Introduction

Forest UI is a developer-first React component library for web apps that expands on the [MUI](https://mui.com/) library. Each component and function designed with TypeScript safety in-mind, easy installation with Git Submodule or NPM (TBD), and thoroughly documented with interactive examples.

## Installation

To build from source, clone the repo and run the following:

```bash
  yarn install
  yarn build
```

## Documentation

The repo comes with a custom made documentation website which can be found here: [Documentation](https://github.com/George-Madeley/Forest-UI)

## Support

For support, contact [George Madeley](mailto:george.madeley@outlook.com) or create an issue on the [GitHub repository](https://github.com/George-Madeley/Forest-UI/issues). To contribute, please follow the [Contributing Guidelines](./CONTRIBUTING.md)

## Audit

To audit the repo, please run the following:

```sh
yarn npm audit --all --recursive
```

More CLI arguments can be found in the [Yarn v4 Docs](https://yarnpkg.com/cli/npm/audit).

This only displays the audit; it does not fix. There is a pacakge called [`yarn-audit-fix`](https://www.npmjs.com/package/yarn-audit-fix) but according to experience at this [issue](https://github.com/antongolub/yarn-audit-fix/issues/360), this package does not work on Yarn v4. Therefore, all fixes must be done manually.

### NPM

You can also use the following command to perform the audit and fix with npm bust this has also caused errors:

```sh
npm i --package-lock-only
rm -rf yarn.lock
npm audit fix
yarn import
rm -rf package-lock.json
```
