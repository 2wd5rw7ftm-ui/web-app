import { countWords, escapeHtml, slugify, truncate } from "./utils.js";

const NOTES = [
  {
    title: "CI 会在每次提交时自动检查",
    body: "推送代码或发起 PR 后，GitHub Actions 会运行 ESLint 和单元测试，结果直接显示在 PR 的检查项里。",
  },
  {
    title: "合并到 main 自动上线",
    body: "主分支一更新，部署工作流就会把站点发布到 GitHub Pages，线上地址打印在运行日志中。",
  },
  {
    title: "Issue 和 PR 自动分类",
    body: "新开的 Issue 或 PR 会根据标题关键词自动打上 bug、feature、docs 等标签，并收到一条欢迎评论。",
  },
  {
    title: "每天定时体检外链",
    body: "定时任务每天检查 data/links.json 里的链接，把结果写成报告提交回仓库，坏链一眼可见。",
  },
];

function render() {
  const list = document.querySelector("#note-list");
  if (!list) {
    return;
  }

  list.innerHTML = NOTES.map((note) => {
    const text = truncate(note.body, 60);
    return [
      `<article class="note" id="${slugify(note.title)}">`,
      `<h2>${escapeHtml(note.title)}</h2>`,
      `<p>${escapeHtml(text)}</p>`,
      `<footer>${countWords(note.body)} 字 · ${escapeHtml(slugify(note.title))}</footer>`,
      "</article>",
    ].join("");
  }).join("");
}

document.addEventListener("DOMContentLoaded", render);
