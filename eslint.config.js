import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      ".astro/",
      "dist/",
      "node_modules/",
      "coverage/",
      "playwright-report/",
      "test-results/",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs["flat/recommended"],
  {
    files: ["public/**/*.js"],
    languageOptions: {
      globals: {
        document: "readonly",
        navigator: "readonly",
        window: "readonly",
      },
    },
  },
  {
    files: ["*.cjs"],
    languageOptions: {
      globals: {
        module: "writable",
        require: "readonly",
      },
    },
  },
  {
    files: ["**/*.astro"],
    rules: {
      "astro/no-conflict-set-directives": "error",
    },
  },
);
