#!/usr/bin/env node

/**
 * 小红书热帖搜索工具
 * 通过 Tavily API 搜索小红书站内热门内容
 *
 * 用法:
 *   node xhs-trending.mjs "美食探店"           # 搜索美食探店热帖
 *   node xhs-trending.mjs "AI工具" -n 10       # 返回10条结果
 *   node xhs-trending.mjs "旅游攻略" --deep    # 深度搜索
 *   node xhs-trending.mjs "美妆" --days 7      # 最近7天的热帖
 *   node xhs-trending.mjs --trending            # 搜索小红书今日热门趋势
 */

function usage() {
  console.error(`Usage: xhs-trending.mjs "关键词" [-n 5] [--deep] [--days 7] [--trending]`);
  console.error(`\nExamples:`);
  console.error(`  node xhs-trending.mjs "美食探店"        搜索小红书美食探店热帖`);
  console.error(`  node xhs-trending.mjs "AI工具" -n 10   返回10条结果`);
  console.error(`  node xhs-trending.mjs --trending        今日小红书热门趋势`);
  console.error(`  node xhs-trending.mjs "美妆" --days 3   最近3天的美妆热帖`);
  process.exit(2);
}

const args = process.argv.slice(2);
if (args.length === 0 || args[0] === "-h" || args[0] === "--help") usage();

let query = "";
let n = 10;
let searchDepth = "basic";
let days = null;
let trending = false;

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "-n") {
    n = Number.parseInt(args[i + 1] ?? "10", 10);
    i++;
  } else if (a === "--deep") {
    searchDepth = "advanced";
  } else if (a === "--days") {
    days = Number.parseInt(args[i + 1] ?? "7", 10);
    i++;
  } else if (a === "--trending") {
    trending = true;
  } else if (!a.startsWith("-")) {
    query = a;
  } else {
    console.error(`Unknown arg: ${a}`);
    usage();
  }
}

const apiKey = (process.env.TAVILY_API_KEY ?? "").trim();
if (!apiKey) {
  console.error("Missing TAVILY_API_KEY");
  console.error("Set it via: export TAVILY_API_KEY=your-key");
  process.exit(1);
}

// 构建小红书专用搜索查询
const xhsQueries = [];

if (trending) {
  // 搜索小红书今日热门趋势
  xhsQueries.push({
    label: "小红书热门趋势",
    query: "小红书 今日热门 trending 热搜 2026",
    topic: "news",
  });
  xhsQueries.push({
    label: "小红书爆款笔记",
    query: "小红书 爆款笔记 热门内容 最火",
    topic: "general",
  });
} else if (query) {
  // 搜索特定关键词的小红书热帖
  xhsQueries.push({
    label: `小红书「${query}」热帖`,
    query: `小红书 ${query} 热门笔记 爆款`,
    topic: "general",
  });
  xhsQueries.push({
    label: `小红书「${query}」最新动态`,
    query: `site:xiaohongshu.com ${query}`,
    topic: "news",
  });
  xhsQueries.push({
    label: `「${query}」趋势分析`,
    query: `小红书 ${query} 趋势 流行 2026`,
    topic: "general",
  });
}

const allResults = [];

for (const q of xhsQueries) {
  const body = {
    api_key: apiKey,
    query: q.query,
    search_depth: searchDepth,
    topic: q.topic,
    max_results: Math.max(1, Math.min(n, 20)),
    include_answer: true,
    include_raw_content: false,
  };

  if (days) {
    body.days = days;
  } else if (q.topic === "news") {
    body.days = 7; // 默认搜最近7天新闻
  }

  try {
    const resp = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      console.error(`Warning: Search "${q.label}" failed (${resp.status}): ${text}`);
      continue;
    }

    const data = await resp.json();

    console.log(`\n## ${q.label}\n`);

    if (data.answer) {
      console.log(`**AI 摘要**: ${data.answer}\n`);
    }

    const results = (data.results ?? []).slice(0, n);
    for (const r of results) {
      const title = String(r?.title ?? "").trim();
      const url = String(r?.url ?? "").trim();
      const content = String(r?.content ?? "").trim();
      const score = r?.score ? ` (${(r.score * 100).toFixed(0)}%)` : "";

      if (!title || !url) continue;

      allResults.push({ title, url, content, score: r?.score ?? 0, section: q.label });

      console.log(`- **${title}**${score}`);
      console.log(`  ${url}`);
      if (content) {
        console.log(`  ${content.slice(0, 200)}${content.length > 200 ? "..." : ""}`);
      }
      console.log();
    }
  } catch (err) {
    console.error(`Warning: Search "${q.label}" error: ${err.message}`);
  }
}

// 输出统计
console.log(`\n---`);
console.log(`共找到 ${allResults.length} 条结果`);

// 高亮小红书站内链接
const xhsLinks = allResults.filter(r => r.url.includes("xiaohongshu.com") || r.url.includes("xhslink.com"));
if (xhsLinks.length > 0) {
  console.log(`\n## 小红书站内链接 (${xhsLinks.length} 条)\n`);
  for (const r of xhsLinks) {
    console.log(`- **${r.title}**`);
    console.log(`  ${r.url}`);
  }
}
