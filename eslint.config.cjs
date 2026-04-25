// eslint.config.cjs
const { defineConfig } = require("eslint/config");
const globals = require("globals");

module.exports = defineConfig([
  {
    ignores: ["node_modules/**"],

    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",

      // Bring in all of Node’s built-in globals as "readonly"
      globals: {
        ...globals.node,
      }
    },

    rules: {
      // your custom rules here
    }
  }
]);
