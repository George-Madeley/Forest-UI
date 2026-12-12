# @forest/config

Forest Config: the ESLint, Prettier, knip, TypeScript, Vite and Vitest presets shared by apps that use `@forest/ui`.

**Documentation:** <https://github.com/George-Madeley/Forest-UI>

## Install

`@forest/config` is published to the same registry as `@forest/ui`
([Installation](https://github.com/George-Madeley/Forest-UI)). Add it as a dev dependency, with the
optional peers of the presets you use:

```bash
yarn add -D @forest/config
```

Apps that use forest-ui as a git submodule already have it, at `packages/forest-config`: import its source by path instead.
See [Installation](https://github.com/George-Madeley/Forest-UI).

## Use

```typescript
// eslint.config.ts
import forestEslint from "@forest/config/eslint";

export default [...forestEslint()];
```

In `tsconfig.json`, `"extends": "@forest/config/tsconfig/app"`; in `package.json`, `"prettier": "@forest/config/prettier"`.

## Links

- [Changelog](https://github.com/George-Madeley/Forest-UI/blob/release/CHANGELOG.md)
- [Issues](https://github.com/George-Madeley/Forest-UI/issues)
