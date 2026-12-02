import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import eslintXo from "eslint-config-xo";
import reactCompiler from "eslint-plugin-react-compiler";
import globals from "globals";
import tseslint from "typescript-eslint";

const FEATURE_NAMES = [
  "auth",
  "calculator",
  "compare",
  "explore",
  "marketing",
  "matchmaker",
  "plans",
  "saved",
  "user",
  "workspace",
] as const;

function buildFeatureBoundaryConfigs() {
  return FEATURE_NAMES.map((feature) => {
    const otherFeaturePatterns = FEATURE_NAMES.filter(
      (candidate) => candidate !== feature,
    ).flatMap((other) => [
      `#/features/${other}/**`,
      `../${other}/**`,
      `../../${other}/**`,
    ]);

    return {
      files: [`src/features/${feature}/**/*.{ts,tsx}`],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["#/app/**", ...otherFeaturePatterns],
                message: `Feature "${feature}" cannot import from \`src/app/\` or other features. Extract shared primitives to \`src/components/\`, \`src/hooks/\`, \`src/lib/\`, or \`src/utils/\`.`,
              },
            ],
          },
        ] as ["error", { patterns: Array<{ group: string[]; message: string }> }],
      },
    };
  });
}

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
      "@eslint-react/no-unstable-context-value": "off",

      // Effect v4 exposes PascalCase schema, service, and combinator factories
      // (Schema.Literals, Schema.TaggedError, Context.Service) invoked without `new`.
      "new-cap": ["error", { capIsNew: false }],
      "unicorn/throw-new-error": "off",

      // Enforce pipeline-only Effect composition (forbid Effect.gen / yield*).
      "no-restricted-syntax": [
        "error",
        {
          selector: "YieldExpression",
          message:
            "Generators (`yield` / `yield*`) are forbidden. Compose Effect, Result, and Option workflows with `.pipe(...)` pipelines.",
        },
      ],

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
  {
    // TigerStyle hard 70-line function limit across application source code.
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "max-lines-per-function": [
        "error",
        { max: 70, skipBlankLines: true, skipComments: true },
      ],
    },
  },
  {
    // Stateless atomic UI component library purity.
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "#/app/**",
                "#/features/**",
                "#/lib/**",
                "#/hooks/**",
                "#/data/**",
                "#/components/layouts/**",
                "wouter",
                "firebase/**",
              ],
              message:
                "UI library components in `src/components/ui/` must remain stateless and domain-agnostic.",
            },
          ],
        },
      ],
    },
  },
  {
    // Bulletproof React unidirectional dependency flow: shared layers cannot import features or app.
    files: [
      "src/{assets,components,config,data,hooks,lib,types,utils}/**/*.{ts,tsx}",
    ],
    ignores: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["#/app/**", "#/features/**"],
              message:
                "Shared modules must not import from `src/features/` or `src/app/` (unidirectional flow: shared -> features -> app).",
            },
          ],
        },
      ],
    },
  },
  ...buildFeatureBoundaryConfigs(),
]);
