import globals from "globals";
import eslintXo from "eslint-config-xo";
import eslintReact from "@eslint-react/eslint-plugin";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  ...eslintXo({
    prettier: "compat",
    browser: true,
  }),
  eslintConfigPrettier,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [eslintReact.configs["strict-type-checked"]],
    languageOptions: {
      globals: globals.browser,
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
