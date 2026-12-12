# @forest/ui

Forest UI: a React component library, built on [MUI](https://mui.com/). Layouts, fields, dialogs, report cards,
notifications, hooks and utilities for web apps, typed with TypeScript.

**Documentation:** <https://github.com/George-Madeley/Forest-UI>

## Install

The package is published to npmjs.org. Install it with its required peers:

```bash
yarn add @forest/ui @mui/material @mui/icons-material @emotion/react @emotion/styled @emotion/cache
```

Some modules need an optional peer as well, such as `notistack` for notifications; the
[Usage](https://github.com/George-Madeley/Forest-UI) page lists them.

## Use

```tsx
import { AppProvider } from "@forest/ui";
import IconStatus from "@forest/ui/components/IconStatus";
```

Import from a module's own path, as above, where you can: modules that need an optional peer are only exported there.

## Links

- [Changelog](https://github.com/George-Madeley/Forest-UI/blob/release/CHANGELOG.md)
- [Issues](https://github.com/George-Madeley/Forest-UI/issues)
- [Contributing](https://github.com/George-Madeley/Forest-UI/blob/release/CONTRIBUTING.md)
