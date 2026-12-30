import assert from "node:assert/strict";
import test from "node:test";

import { countWords, escapeHtml, slugify, truncate } from "../assets/utils.js";

test("slugify 把空格和符号压成连字符", () => {
  assert.equal(slugify("Hello GitHub Actions"), "hello-github-actions");
});

test("slugify 保留中文并去掉首尾连字符", () => {
  assert.equal(slugify("  自动部署 到 Pages! "), "自动部署-到-pages");
});

test("escapeHtml 转义全部危险字符", () => {
  assert.equal(
    escapeHtml('<a href="x">&\'</a>'),
    "&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;",
  );
});

test("truncate 超长时截断并加省略号", () => {
  assert.equal(truncate("abcdefghij", 5), "abcde…");
});

test("truncate 未超长时原样返回", () => {
  assert.equal(truncate("abc", 5), "abc");
});

test("countWords 中文按字数、英文按词数统计", () => {
  assert.equal(countWords("自动 部署 two words"), 6);
  assert.equal(countWords(""), 0);
});
