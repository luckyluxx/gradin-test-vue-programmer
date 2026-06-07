import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import vueParser  from 'vue-eslint-parser'
import { defineConfig } from "eslint/config";
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      parser: tseslint.parser,
      globals: globals.browser
    }
  },

  tseslint.configs.recommended,
  pluginVue.configs["flat/essential"],
   stylistic.configs.customize({
      indent: 2,
      semi: false,
      quotes: 'single',
  }),

  {
    files: ["**/*.vue", "**/*.ts"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        extraFileExtensions: ['.vue'],
        parser: tseslint.parser,
        projectService: true,
        allowDefaultProject: ["vite.config.ts", "eslint.config.js"]
      }
    }
  },

  {
    plugins: {
      vue: pluginVue,
    },
    rules: {
      "no-undef": "off",
      "indent": "off",

      "vue/multi-word-component-names": "off",
      "vue/first-attribute-linebreak": ["error", {
        singleline: "beside",
        multiline: "below",
      }],
      "vue/block-tag-newline": "error",
      "vue/component-api-style": "error",
      "vue/component-name-in-template-casing": ["error", "PascalCase", { registeredComponentsOnly: false }],
      "vue/no-extra-parens": "off",
      "vue/define-macros-order": "error",
      "vue/html-indent": ["warn", 2],
      "vue/html-comment-content-newline": "error",
      "vue/html-comment-content-spacing": "error",
      "vue/html-comment-indent": "error",
      "vue/match-component-file-name": "error",
      "vue/no-empty-component-block": "error",
      "vue/no-multiple-objects-in-class": "error",
      "vue/no-reserved-component-names": "error",
      "vue/no-template-target-blank": "error",
      "vue/no-useless-mustaches": "error",
      "vue/no-useless-v-bind": "error",
      "vue/padding-line-between-blocks": "error",
      "vue/prefer-separate-static-class": "error",
      "vue/prefer-true-attribute-shorthand": "error",
      "vue/no-restricted-class": ["error", "/^(p|m)(l|r)-/"],
      "vue/valid-v-slot": ["error", {
        allowModifiers: true,
      }],
      "vue/no-irregular-whitespace": "error",
      "vue/template-curly-spacing": "error",
    }
  }
]);
