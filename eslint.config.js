import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import { defineConfig } from "eslint/config";
import { useFormatDate } from "./eslint-rules/use-format-date.js";

export default defineConfig([
  { ignores: ["dist", ".rule-test"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: {
      fernhouse: { rules: { "use-format-date": useFormatDate } },
    },
    rules: {
      "fernhouse/use-format-date": "error",
    },
  },
]);
