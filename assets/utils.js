/**
 * 纯函数工具集：不依赖 DOM，可在浏览器和 Node 测试环境中直接复用。
 */

const ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * 把任意标题转成 URL 友好的 slug。
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * 转义 HTML 特殊字符，避免把用户输入直接插入页面时产生 XSS。
 * @param {string} text
 * @returns {string}
 */
export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ESCAPE_MAP[char]);
}

/**
 * 按长度截断文本，超出部分用省略号代替。
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(text, maxLength) {
  const value = String(text);
  if (value.length <= maxLength) {
    return value;
  }
  return `${value.slice(0, maxLength).trimEnd()}…`;
}

/**
 * 统计字符串里的单词数量（中文按字数计）。
 * @param {string} text
 * @returns {number}
 */
export function countWords(text) {
  const value = String(text).trim();
  if (value === "") {
    return 0;
  }
  const cjkChars = value.match(/[\u4e00-\u9fa5]/g) ?? [];
  const latinWords = value
    .replace(/[\u4e00-\u9fa5]/g, " ")
    .split(/\s+/)
    .filter((word) => word !== "");
  return cjkChars.length + latinWords.length;
}
