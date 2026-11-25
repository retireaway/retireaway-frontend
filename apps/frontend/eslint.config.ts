import globals from "globals";
import eslintXo from "eslint-config-xo";
import eslintReact from "@eslint-react/eslint-plugin";
import reactCompiler from "eslint-plugin-react-compiler";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([".*", "dist", "scratch"]),
  ...eslintXo({
    prettier: "compat",
    browser: true,
  }),
  eslintConfigPrettier,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [eslintReact.configs["strict-type-checked"]],
    plugins: {
      "react-compiler": reactCompiler,
    },
    rules: {
      "react-compiler/react-compiler": "error",

      "@eslint-react/no-unstable-context-value": "off", // React Compiler automatically memoizes the context value

      "@typescript-eslint/no-restricted-types": [
        "error",
        {
          types: {
            object: {
              message:
                "The `object` type is hard to use. Use `Record<string, unknown>` instead.",
              fixWith: "Record<string, unknown>",
            },
            buffer: {
              message: "Use Uint8Array instead.",
              suggest: ["Uint8Array"],
            },
            "[]": "Don't use the empty array type `[]`. It only allows empty arrays. Use `SomeType[]` instead.",
            "[[]]":
              "Don't use `[[]]`. It only allows an array with a single element which is an empty array. Use `SomeType[][]` instead.",
            "[[[]]]": "Don't use `[[[]]]`. Use `SomeType[][][]` instead.",
            "[[[[]]]]": "ur drunk 🤡",
            "[[[[[]]]]]": "🦄💥",
          },
        },
      ],
    },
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
