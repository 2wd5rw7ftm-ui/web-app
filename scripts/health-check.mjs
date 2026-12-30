import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROOT = process.cwd();
const LINKS_FILE = join(ROOT, "data", "links.json");
const REPORT_FILE = join(ROOT, "reports", "link-report.md");
const TIMEOUT_MS = 10000;

async function checkLink(link) {
  try {
    const response = await fetch(link.url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return { ...link, status: response.status, ok: response.ok };
  } catch (error) {
    return { ...link, status: 0, ok: false, error: error.message };
  }
}

function toMarkdown(results) {
  const stamp = new Date().toISOString().replace("T", " ").slice(0, 19);
  const broken = results.filter((item) => !item.ok);
  const rows = results.map((item) => {
    const state = item.ok ? "✅ 正常" : "❌ 异常";
    const code = item.status === 0 ? "请求失败" : String(item.status);
    return `| ${item.name} | ${item.url} | ${code} | ${state} |`;
  });

  return [
    "# 外链体检报告",
    "",
    `- 检查时间（UTC）：${stamp}`,
    `- 链接总数：${results.length}`,
    `- 异常数量：${broken.length}`,
    "",
    "| 名称 | 地址 | 状态码 | 结果 |",
    "| --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n");
}

const raw = await readFile(LINKS_FILE, "utf8");
const { links } = JSON.parse(raw);
const results = [];

for (const link of links) {
  results.push(await checkLink(link));
}

await mkdir(dirname(REPORT_FILE), { recursive: true });
await writeFile(REPORT_FILE, toMarkdown(results), "utf8");

for (const item of results) {
  const state = item.ok ? "OK" : "BROKEN";
  console.log(`[${state}] ${item.status} ${item.url}`);
}

const brokenCount = results.filter((item) => !item.ok).length;
console.log(`检查完成：${results.length} 个链接，${brokenCount} 个异常。`);
