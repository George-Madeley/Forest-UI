# Contributing

## Installation

Once the project has been cloned, create a new branch off of release to isolate your changes. Then, you can install the project dependencies with `yarn`.

Note, this repo is using Yarn v4.12.0. If you're stuck on Yarn v1.22.22, please run the following:

```sh
corepack enable
yarn install
```

Any changes you make to the packages in `./packages/*` must be documented both inline in the source file and on the documentation website found in `./web`.

## Website

To start development on the website, please run the following commands:

### Development

```sh
# Retrieve the Git Submodules
git submodule init
git submodule update --init --recursive

# Generate code
yarn workspace web gen:lib
yarn workspace web gen:deps
yarn workspace web gen:learn

# To launch in development mode with HMR
yarn workspace web dev

# To build
yarn workspace web build
# To launch the build
yarn workspace web start
```

### Build

To build the website, please run the following commands:

```sh
# Retrieve the Git Submodules
git submodule init
git submodule update --init --recursive

# Generate code
yarn workspace web gen:lib
yarn workspace web gen:deps
yarn workspace web gen:learn

# Build the website
yarn workspace web build

# To preview the build
yarn workspace web start
```

The website is built with Next.js so please ensure you have a good understanding of this before proceeding. However, if you CBA, please look at the pre-exiting pages to understand how items such as the contents page, bottom navigation, navigational sidebar, and dependency table work.

### Deployment

To deploy the website:

```sh
# build the Docker image
docker build -f Dockerfile.deploy -t forest/ui:latest .

# Launch the docker container
docker compose up
```

## Commit Lint

This repository uses commit linters on the commit messages. If your commit messages do not comply with the commit standard used, the commit will be rejected.

**NOTE: VSCode's Source Control extension does not inform you of any commit message problems and will instead just display an error message. Use CLI to get more info about the linting error.**

To read more about how to structure commit messages, please read [Conventional Commitlint Summary](https://www.conventionalcommits.org/en/v1.0.0/#summary)

## Testing

`@forest/ui` and `@forest/geomap` are tested with [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro). CI runs every library's tests with coverage before the build. A failing test, or coverage below the thresholds in a library's `vitest.config.ts`, stops the pipeline.

```bash
yarn test                              # every library's tests
yarn workspace @forest/ui test            # run once
yarn workspace @forest/ui test:watch      # re-run on change
yarn workspace @forest/ui test:coverage   # coverage report in packages/forest-ui/coverage
```

The same scripts exist for `@forest/geomap`.

- **Unit tests** sit next to the file they test, as `Name.test.ts(x)`. Each tested script has its own folder with an `index.ts`, the script and its tests, like components do.
- **Integration tests** live in the library's `tests/` folder (e.g. `packages/forest-ui/tests/`) and import only from `../src`, as a consumer of the library would.
- **Helpers** live in the library's `tests/utils/`. Use `renderWithProviders` from `render.tsx` to render inside an MUI theme (and, in `@forest/ui`, a stub router). In `@forest/geomap`, `renderMap` renders inside a `GeoMap`.

Add or update tests with every behaviour change. The `new-component` Claude Code skill scaffolds a test for each new component.

## Code Linting and Formatting

When you commit your files, a lint and format checker will run to ensure your contributions adhere to our linting and formatting standard. If your code does not meet the standard, your contributions will not be committed and you will have to fix these issues.

## Auditing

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
