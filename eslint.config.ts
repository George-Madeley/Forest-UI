import pluginJs from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import pluginImport from "eslint-plugin-import";
import pluginJsdoc from "eslint-plugin-jsdoc";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginImportSort from "eslint-plugin-simple-import-sort";
import pluginNext from "@next/eslint-plugin-next";
import globals from "globals";
import tseslint from "typescript-eslint";

/**
 * This is the esLinter configuration file that dictates how all of the
 * type/javascript files are formatted and linted.
 */
export default defineConfig([
  globalIgnores([
    "**/node_modules/*",
    "**/public/*",
    "**/build/*",
    "**/.react-router/*",
    "**/.next/*",
    "**/imports/*",
    "**/gen/*",
    "**/dist/*",
    "**/coverage/*",
    "**/reports/*",
    "**/next-env.d.ts",
  ]),
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    plugins: { js: pluginJs },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: __dirname,
      },
    },
  },
  tseslint.configs.recommended,
  tseslint.configs.stylistic,
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat["jsx-runtime"],
  pluginReactHooks.configs.flat["recommended-latest"],
  {
    files: ["**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}"],
    plugins: {
      "@next/next": pluginNext,
    },
    settings: {
      next: {
        rootDir: "web/",
      },
    },
  },
  {
    files: ["{packages,scripts,web}/**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "simple-import-sort": pluginImportSort,
      import: pluginImport,
    },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-expressions": [
        "error",
        { allowShortCircuit: true, allowTernary: true },
      ],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { regex: "^@mui/[^/]+$" },
            { regex: "^@toolpad/[^/]+$" },
            { regex: "^@forest-ui/[^/]+$" },
          ],
        },
      ],
      "react/boolean-prop-naming": "error",
      "react/button-has-type": "error",
      "react/display-name": "error",
      "react/hook-use-state": "warn",
      "react/jsx-boolean-value": "warn",
      "react/jsx-handler-names": "warn",
      "react/jsx-pascal-case": "error",
      "react/jsx-sort-props": "warn",
      "react/jsx-uses-react": "error",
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
  {
    files: ["web/src/**/*.{ts,tsx}"],
    ignores: ["web/src/components/NextLink.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/link",
              message:
                'Import from "~/components/NextLink" so it can be passed to client components from server components.',
            },
          ],
          patterns: [
            { regex: "^@mui/[^/]+$" },
            { regex: "^@toolpad/[^/]+$" },
            { regex: "^@forest-ui/[^/]+$" },
          ],
        },
      ],
    },
  },
  {
    files: [
      "packages/forest-geomap/src/**/*.{ts,tsx}",
      "packages/forest-ui/src/**/*.{ts,tsx}",
      "packages/*/tests/**/*.{ts,tsx}",
    ],
    ignores: ["**/*.d.ts"],
    plugins: { jsdoc: pluginJsdoc },
    settings: { jsdoc: { mode: "typescript" } },
    rules: {
      "jsdoc/require-jsdoc": [
        "warn",
        {
          publicOnly: false,
          require: {
            ArrowFunctionExpression: true,
            ClassDeclaration: true,
            FunctionDeclaration: true,
            FunctionExpression: true,
          },
          contexts: [
            "VariableDeclaration:not(ExportNamedDeclaration > VariableDeclaration, ForOfStatement > VariableDeclaration, ForInStatement > VariableDeclaration)",
            "ExportNamedDeclaration:has(> VariableDeclaration)",
            "TSInterfaceDeclaration",
            "TSTypeAliasDeclaration",
            "TSEnumDeclaration",
            "TSInterfaceDeclaration TSPropertySignature",
          ],
        },
      ],
      "jsdoc/require-description": [
        "warn",
        { contexts: ["any"], exemptedBy: ["inheritDoc"] },
      ],
      "jsdoc/check-param-names": "warn",
    },
  },
  {
    // The libraries don't load @forest/ui/overrides, so its global declarations
    // typecheck but these calls would fail at runtime.
    files: [
      "packages/forest-geomap/src/**/*.{ts,tsx}",
      "packages/forest-ui/src/**/*.{ts,tsx}",
      "packages/*/tests/**/*.{ts,tsx}",
      "web/src/**/*.{ts,tsx}",
    ],
    ignores: ["packages/forest-ui/src/utils/overrides/**"],
    rules: {
      "no-restricted-properties": [
        "error",
        ...["explicitEntries", "explicitKeys", "explicitValues"].map(
          (property) => ({
            object: "Object",
            property,
            message: `Use ${property} from @forest/ui/utils/collections.`,
          })
        ),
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
        ...["clamp", "toFixedDown"].map((property) => ({
          property,
          message: `Use ${property} from @forest/ui/utils/numbers.`,
        })),
        {
          property: "toTitleCase",
          message: "Use toTitleCase from @forest/ui/utils/strings.",
        },
      ],
    },
  },
]);
