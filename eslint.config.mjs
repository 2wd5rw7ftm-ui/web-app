import js from "@eslint/js";

export default [
  {
    ignores: ["node_modules/**", "reports/**", ".github/**", "eslint.config.mjs"],
  },
  js.configs.recommended,
  {
    files: ["assets/**/*.js", "tests/**/*.mjs", "scripts/**/*.mjs"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        fetch: "readonly",
        setTimeout: "readonly",
        URL: "readonly",
        AbortSignal: "readonly",
        process: "readonly",
      },
    },
  },
];
