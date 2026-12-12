/**
 * @packageDocumentation
 *
 * The Prettier config the apps share. Reference it from `package.json`
 * (`"prettier": "@forest/config/prettier"`) or re-export it from a config file.
 */
import type { Config } from "prettier";

/**
 * The shared Prettier options. Line endings are always LF: Git and every
 * tool the apps use handle them on Windows too.
 */
const config: Config = {
  trailingComma: "es5",
  tabWidth: 2,
  useTabs: false,
  singleQuote: false,
  printWidth: 80,
  endOfLine: "lf",
};

export default config;
