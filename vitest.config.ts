import { configDefaults, defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  // 既存の Vite 設定（alias, plugin-vue など）を引き継ぐ
  viteConfig,
  defineConfig({
    test: {
      // Jest 風に describe / it / expect / vi をグローバルで使う
      globals: true,

      // Vue コンポーネントや DOM を触るテスト向け
      // ロジックだけをテストするなら "node" に変えてもよい
      environment: "jsdom",

      // テスト対象の置き場所を明示
      include: [
        "src/**/*.test.{ts,tsx,js,jsx}",
        "src/**/*.spec.{ts,tsx,js,jsx}",
        "tests/**/*.test.{ts,tsx,js,jsx}",
        "tests/**/*.spec.{ts,tsx,js,jsx}",
      ],

      // Vitest v4 では exclude の既定が絞られたので、
      // dist / coverage も明示的に除外しておく
      exclude: [...configDefaults.exclude, "dist/**", "coverage/**", "e2e/**"],

      // 共通セットアップが必要になったら有効化
      // 例:
      // - @testing-library/jest-dom/vitest
      // - fetch / localStorage の mock
      // - afterEach の共通 cleanup
      //
      // setupFiles: ["./src/test/setup.ts"],
    },
  }),
);
