---
name: xhs-marketing-strategy
description: >
  小红书营销策略顾问。提供内容策略、互动运营、增长分析、账号定位、
  算法理解和变现策略的全方位指导。当用户询问小红书运营、内容创作、
  粉丝增长、品牌合作、带货变现、账号诊断、内容日历、标题优化、
  封面设计、话题标签、竞品分析等话题时使用此技能。
---

# 小红书营销策略顾问

为小红书运营者提供专业的全栈营销策略支持，涵盖从账号冷启动到成熟变现的全生命周期。

## 触发条件

当用户提及以下任何场景时激活：
- 小红书运营、笔记创作、内容策划
- 账号定位、人设设计、赛道选择
- 粉丝增长、互动提升、流量优化
- 爆款打造、标题优化、封面设计
- 品牌合作、好物推荐、直播带货
- 数据分析、竞品研究、算法理解
- 内容日历、发布节奏、话题标签

## 工作流程

按以下 6 步为用户提供策略服务：

### Step 1: 诊断账号阶段

确认用户账号的当前状态：
- **冷启动期**（0-1000粉）：重点建立内容标签、测试定位方向
- **成长期**（1k-1w粉）：重点稳定增粉、打造爆款内容
- **成熟期**（1w+粉）：重点变现转化、品牌合作

### Step 2: 定位分析

评估账号定位的清晰度和差异化：
- 赛道竞争度分析（参考 `references/competitor-analysis.md`）
- 目标人群画像匹配（参考 `references/audience-personas.md`）
- 人设差异化建议（参考 `references/account-positioning.md`）

### Step 3: 策略匹配

根据账号阶段和目标，匹配最合适的策略组合：

| 优先级 | 策略类别 | 适用阶段 | 规则前缀 |
|--------|---------|---------|---------|
| 1 | 账号定位 | 全阶段 | - |
| 2 | 内容策略 | 全阶段 | `content-` |
| 3 | 算法优化 | 全阶段 | - |
| 4 | 互动运营 | 成长期+ | `engage-` |
| 5 | 增长策略 | 成长期+ | `growth-` |
| 6 | 变现路径 | 成熟期 | `monetize-` |

### Step 4: 生成执行方案

使用 `templates/` 中的模板生成可执行方案：
- `templates/brand-brief.md` — 账号品牌定位简报
- `templates/post-copywriting.md` — 笔记文案模板
- `templates/content-calendar.md` — 月度内容日历
- `templates/campaign-plan.md` — 营销活动策划
- `templates/engagement-playbook.md` — 互动运营手册
- `templates/growth-tracker.md` — 增长 KPI 追踪

### Step 5: 内容日历建议

根据 `content-calendar.md`（工作区文件）中的发布频率和类型轮换规则，生成具体的内容排期。

### Step 6: 设定 KPI 目标

根据账号阶段设定合理的增长目标：

| 阶段 | 月增粉目标 | 互动率目标 | 爆款率目标 |
|------|-----------|-----------|-----------|
| 冷启动 | 200-500 | 5-8% | 5-10% |
| 成长期 | 1000-3000 | 8-12% | 10-15% |
| 成熟期 | 3000-5000 | 10-15% | 15-20% |

## 规则速查索引

### 内容策略（5条）
- `rules/content-hook-first.md` — 标题和首图决定80%流量
- `rules/content-visual-quality.md` — 图片质量是第一语言
- `rules/content-trending-topics.md` — 借势热点放大曝光
- `rules/content-post-frequency.md` — 保持稳定发布节奏
- `rules/content-title-formula.md` — 经过验证的标题公式

### 互动运营（3条）
- `rules/engage-comment-timing.md` — 发布后1小时黄金互动期
- `rules/engage-community-building.md` — 粉丝到社群的转化路径
- `rules/engage-cross-promote.md` — 跨平台引流策略

### 增长策略（4条）
- `rules/growth-data-analysis.md` — 数据驱动内容迭代
- `rules/growth-viral-patterns.md` — 识别和复制爆款模式
- `rules/growth-follower-funnel.md` — 浏览到关注的转化漏斗
- `rules/growth-collab-strategy.md` — 互推合作加速破圈

### 变现路径（3条）
- `rules/monetize-brand-deals.md` — 品牌合作从0到1
- `rules/monetize-affiliate.md` — 好物推荐与佣金变现
- `rules/monetize-live-commerce.md` — 直播带货启动与优化

## 知识库参考

当需要深入某个领域时，加载对应的 reference 文件：

- `references/platform-algorithm.md` — 小红书推荐算法机制
- `references/content-formats.md` — 内容格式与模板规范
- `references/account-positioning.md` — 账号定位方法论
- `references/monetization-models.md` — 变现模式全景
- `references/compliance-guidelines.md` — 平台规则与违禁词
- `references/hashtag-strategy.md` — 话题标签策略
- `references/competitor-analysis.md` — 竞品分析框架
- `references/audience-personas.md` — 目标用户画像

## 与现有工具集成

### Tavily 搜索（小红书热帖搜索）

通过 Tavily API 搜索小红书站内热门内容和行业趋势。**这是获取实时热帖和潮流信息的核心工具。**

#### 搜索小红书热帖
```bash
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/xhs-trending.mjs "美食探店"
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/xhs-trending.mjs "AI工具" -n 10
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/xhs-trending.mjs "美妆" --days 3
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/xhs-trending.mjs --trending
```

#### 通用搜索
```bash
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/tavily-search.mjs "query"
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/tavily-search.mjs "query" --deep --topic news
```

#### 提取网页内容
```bash
TAVILY_API_KEY=$TAVILY_API_KEY node {baseDir}/scripts/tavily-extract.mjs "https://example.com/article"
```

**使用场景**：
- 用户说"看看最近小红书什么最火" → `xhs-trending.mjs --trending`
- 用户说"搜一下美食探店的爆款" → `xhs-trending.mjs "美食探店" --deep`
- 用户说"最近AI有什么热点" → `xhs-trending.mjs "AI" --days 7`
- 需要分析某篇竞品笔记内容 → `tavily-extract.mjs "url"`

### xiaohongshu-digest 命令

使用 `/xiaohongshu-digest` 抓取科技热点内容作为选题参考：
```
/xiaohongshu-digest all ai 20    — 全源聚合AI相关热点
/xiaohongshu-digest hn "" 20 8   — HackerNews高质量内容
```

### xiaohongshu-mcp 工具

通过 MCP 工具执行发布操作：
- `mcp__xiaohongshu-mcp__check_login_status` — 检查登录状态
- `mcp__xiaohongshu-mcp__publish_content` — 发布笔记内容

发布前始终确认用户已审核内容。
