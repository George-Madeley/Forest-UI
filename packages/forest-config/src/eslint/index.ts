/**
 * @packageDocumentation
 *
 * The ESLint flat config the apps share: recommended JavaScript, TypeScript
 * and React rules, sorted imports, and bans on MUI and forest-ui barrel imports
 * and the prototype helpers forest-ui 2 installed.
 */
import js from "@eslint/js";
import type { Linter } from "eslint";
import { defineConfig, globalIgnores } from "eslint/config";
import pluginImport from "eslint-plugin-import";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

/** An import pattern to ban, as `no-restricted-imports` takes it. */
export interface RestrictedImport {
  /** Regular expression the module must not match. */
  regex: string;
  /** Why, and what to import instead. */
  message?: string;
}

/** Options of {@link forestEslint}. */
export interface ForestEslintOptions {
  /**
   * Files the rules apply to.
   *
   * @default ["**\/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"]
   */
  files?: string[];
  /**
   * Folders and files to ignore, added to {@link defaultIgnores}.
   *
   * @default []
   */
  ignores?: string[];
  /**
   * Imports to ban, added to {@link defaultRestrictedImports}.
   *
   * @default []
   */
  restrictedImports?: RestrictedImport[];
  /**
   * React version for eslint-plugin-react.
   *
   * @default "detect"
   */
  reactVersion?: string;
}

/** Folders no app lints: dependencies, build output and generated code. */
export const defaultIgnores = [
  "**/node_modules/",
  "**/public/",
  "**/build/",
  "**/dist/",
  "**/coverage/",
  "**/target/",
  "**/gen/",
  "imports/",
  "**/.react-router/",
  "**/.next/",
];

/** Barrel imports that load more than the module needed. */
export const defaultRestrictedImports: RestrictedImport[] = [
  {
    regex: "^@mui/[^/]+$",
    message: 'Import from the component\'s path, e.g. "@mui/material/Button".',
  },
  {
    regex:
      "^@forest/(ui|geomap)(/(components|contexts|hooks|modules|providers|styles|testing|types|utils))?$",
    message: 'Import from the module\'s path, e.g. "@forest/ui/hooks/useNoti".',
  },
];

/** Bans on the prototype helpers forest-ui 2 installed, removed in forest-ui 3. */
const overridesBans = [
  ...["explicitEntries", "explicitKeys", "explicitValues"].map((property) => ({
    object: "Object",
    property,
    message: `Use ${property} from @forest/ui/utils/collections.`,
  })),
  {
    object: "Object",
    property: "merge",
    message: "Use mergeDefined from @forest/ui/utils/collections.",
  },
  {
    object: "Number",
    property: "withUnits",
    message: "Use withUnits from @forest/ui/utils/numbers.",
  },
  {
    property: "toFixedDown",
    message: "Use toFixedDown from @forest/ui/utils/numbers.",
  },
  {
    property: "toTitleCase",
    message: "Use toTitleCase from @forest/ui/utils/strings.",
  },
];

/**
 * Builds the shared ESLint flat config. Spread it into the app's own config
 * and add or override rules after it.
 *
 * @param options - {@link ForestEslintOptions}
 * @returns The flat config.
 */
export default function forestEslint(
  options: ForestEslintOptions = {}
): Linter.Config[] {
  const {
    files = ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    ignores = [],
    restrictedImports = [],
    reactVersion = "detect",
  } = options;
  return defineConfig([
    globalIgnores([...defaultIgnores, ...ignores]),
    {
      files,
      extends: [
        js.configs.recommended,
        tseslint.configs.recommended,
        tseslint.configs.stylistic,
        pluginReact.configs.flat.recommended,
        pluginReact.configs.flat["jsx-runtime"],
        pluginReactHooks.configs.flat["recommended-latest"],
      ],
      languageOptions: {
        globals: { ...globals.browser, ...globals.node },
      },
      plugins: {
        "simple-import-sort": pluginImportSort,
        import: pluginImport,
      },
      settings: { react: { version: reactVersion } },
      rules: {
        "@typescript-eslint/no-empty-function": "off",
        "@typescript-eslint/no-explicit-any": "warn",
        "@typescript-eslint/no-unused-expressions": [
          "error",
          { allowShortCircuit: true, allowTernary: true },
        ],
        "@typescript-eslint/no-unused-vars": [
          "error",
          { ignoreRestSiblings: true },
        ],
        "no-restricted-imports": [
          "error",
          {
            patterns: [...defaultRestrictedImports, ...restrictedImports],
          },
        ],
        "no-restricted-properties": ["error", ...overridesBans],
        "react/boolean-prop-naming": "error",
        "react/button-has-type": "error",
        "react/display-name": "error",
        "react/hook-use-state": "warn",
        "react/jsx-boolean-value": "warn",
        "react/jsx-handler-names": "warn",
        "react/jsx-pascal-case": "error",
        "react/jsx-sort-props": "warn",
        "react/no-children-prop": "error",
        "react/no-danger-with-children": "error",
        "react/prefer-stateless-function": "error",
        "react/prop-types": "error",
        "simple-import-sort/imports": "warn",
        "simple-import-sort/exports": "warn",
        "import/first": "error",
        "import/newline-after-import": "error",
        "import/no-duplicates": "error",
      },
    },
  ]);
}
