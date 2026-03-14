/**
 * Prettier 設定
 * できるだけ少数の明示設定に留めています。
 * 整形方針を増やしすぎると、チーム移動時の差分だけ増えやすいためです。
 *
 * @type {import("prettier").Config}
 */
const config = {
  // 文末セミコロンは付ける
  semi: true,

  // 文字列はダブルクォート
  singleQuote: false,

  // 末尾カンマは付ける
  trailingComma: "all",

  // 1 行の目安
  printWidth: 120,

  // 基本は 2 スペース
  tabWidth: 2,
  useTabs: false,

  // OS 差分で改行が荒れないよう固定
  endOfLine: "lf",

  // Vue の <script> / <style> は追加インデントしない
  vueIndentScriptAndStyle: false,
};

export default config;
