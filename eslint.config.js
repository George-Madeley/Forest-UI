import { fixupPluginRules } from "@eslint/compat";
import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginReactRefresh from "eslint-plugin-react-refresh";
import pluginTsDoc from "eslint-plugin-tsdoc";
import tseslint from "typescript-eslint";

export default tseslint.config(
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  ...tseslint.configs.stylistic,
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat["jsx-runtime"],
  {
    files: ["**/*.{ts,tsx,js,jsx,mjs,cjs}"],
    ignores: [
      "node_modules/**/*",
      "public/**/*",
      "build/**/*",
      "dist/**/*",
      "frontend/shared/src/gen/**/*",
      "backend/**/*",
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      tsdoc: pluginTsDoc,
      "react-hooks": fixupPluginRules(pluginReactHooks),
      "react-refresh": fixupPluginRules(pluginReactRefresh),
    },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "no-empty-function": "off",
      "react/button-has-type": "error",
      "react/display-name": "error",
      "react/jsx-no-bind": "error",
      "react/jsx-uses-react": "error",
      "react/no-children-prop": "error",
      "react/no-danger-with-children": "error",
      "react/prop-types": "error",
      "react/boolean-prop-naming": "error",
      "react/hook-use-state": "warn",
      "react/jsx-boolean-value": "warn",
      "react/jsx-handler-names": "warn",
      "react/jsx-pascal-case": "error",
      "react/jsx-sort-props": "warn",
      "react/no-multi-comp": "warn",
      "react/prefer-stateless-function": "error",
      "tsdoc/syntax": "warn",
    },
  },
  {
    files: ["**/*.js"],
    ...tseslint.configs.disableTypeChecked,
    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/prefer-ts-expect-error": "off",
    },
  },
  {
    files: ["backend/**/*.{ts,tsx,js,jsx,mjs,cjs}"],
    env: {
      node: "true",
    },
  }
);
