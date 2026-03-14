import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import vue from "eslint-plugin-vue";
import globals from "globals";
import vitest from "@vitest/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  // プロジェクト全体で lint 対象から外すもの
  globalIgnores(["dist/**", "coverage/**"]),

  {
    name: "app/source",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,tsx,vue}"],
    ignores: [
      // 生成物や設定ファイルは別ブロックで扱う
      "**/*.d.ts",
      "eslint.config.*",
      "prettier.config.*",
      "vite.config.*",
      "vitest.config.*",
    ],
    extends: [
      // ESLint 標準の推奨ルール
      js.configs.recommended,

      // TypeScript 向け推奨ルール
      ...tseslint.configs.recommended,

      // Vue 3 向け推奨ルール
      ...vue.configs["flat/recommended"],
    ],
    languageOptions: {
      // 構文は常に最新を許可
      ecmaVersion: "latest",

      // Vite / Vue 3 の通常構成を前提に ES Modules 扱い
      sourceType: "module",

      // ブラウザ向けアプリのグローバル変数を許可
      globals: {
        ...globals.browser,
      },
    },
    linterOptions: {
      // 使っていない eslint-disable はエラーにする
      reportUnusedDisableDirectives: "error",

      // 無意味な inline config は警告にする
      reportUnusedInlineConfigs: "warn",
    },
    rules: {
      // Vue SFC で単一単語コンポーネント名を許可したい場合は off
      // 厳格運用したいならこの行を削除してください
      "vue/multi-word-component-names": "off",
    },
  },

  {
    name: "app/vue-sfc-typescript",
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        // .vue 自体の parser は vue-eslint-parser のままにし、
        // <script lang="ts"> の中だけ TypeScript parser を使う
        parser: tseslint.parser,
        extraFileExtensions: [".vue"],
      },
    },
  },

  {
    name: "app/typescript",
    files: ["**/*.{ts,mts,cts,tsx,vue}"],
    rules: {
      // TypeScript では no-undef より型チェック側に任せる方が適切
      "no-undef": "off",
    },
  },

  {
    name: "app/node-config-files",
    files: [
      "eslint.config.*",
      "prettier.config.*",
      "vite.config.*",
      "vitest.config.*",
    ],
    languageOptions: {
      // Node 上で動く設定ファイル用の globals
      globals: {
        ...globals.node,
      },
    },
  },

  {
    name: "tests/vitest",
    files: [
      "**/*.test.{js,mjs,cjs,ts,mts,cts,jsx,tsx}",
      "**/*.spec.{js,mjs,cjs,ts,mts,cts,jsx,tsx}",
      "tests/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}",
    ],
    plugins: {
      // plugin 名は標準の "vitest" を使う
      // eslint-config-prettier は標準名前提で衝突ルールを無効化するため
      vitest,
    },
    languageOptions: {
      // Vitest の describe / it / expect / vi などをグローバル利用可能にする
      globals: {
        ...vitest.environments.env.globals,
      },
    },
    rules: {
      // Vitest 推奨ルールを有効化
      ...vitest.configs.recommended.rules,
    },
  },

  // Prettier と衝突する整形系ルールは最後に無効化する
  eslintConfigPrettier,
]);
