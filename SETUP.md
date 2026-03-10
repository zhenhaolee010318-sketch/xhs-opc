# 安装指南

## 在 OpenClaw 中使用

### 方式一：直接克隆到工作区

```bash
# 克隆项目到 OpenClaw 工作区
git clone https://github.com/<your-username>/xhs-marketing-strategy ~/.openclaw/workspace/xhs-marketing-strategy

# 或者克隆后复制工作区文件到 OpenClaw 根目录
git clone https://github.com/<your-username>/xhs-marketing-strategy /tmp/xhs-marketing-strategy
cp /tmp/xhs-marketing-strategy/SOUL.md ~/.openclaw/workspace/SOUL.md
cp /tmp/xhs-marketing-strategy/AGENTS.md ~/.openclaw/workspace/AGENTS.md
cp /tmp/xhs-marketing-strategy/MEMORY.md ~/.openclaw/workspace/MEMORY.md
cp /tmp/xhs-marketing-strategy/HEARTBEAT.md ~/.openclaw/workspace/HEARTBEAT.md
cp /tmp/xhs-marketing-strategy/content-calendar.md ~/.openclaw/workspace/content-calendar.md
```

### 方式二：作为 OpenClaw Extension

```bash
# 复制到 extensions 目录
cp -r xhs-marketing-strategy ~/.openclaw/extensions/xhs-marketing-strategy
```

## 在 Claude Code 中使用

### 安装 Skill

```bash
# 方式一：通过 npx skills 安装（推荐）
cd your-project
npx skills add https://github.com/<your-username>/xhs-marketing-strategy

# 方式二：手动安装
cp -r skills/xhs-marketing-strategy ~/.agents/skills/xhs-marketing-strategy
ln -s ~/.agents/skills/xhs-marketing-strategy ~/.claude/skills/xhs-marketing-strategy
```

### 验证安装

在 Claude Code 中输入以下提示测试：
- "帮我分析小红书账号定位"
- "制定本周内容日历"
- "如何打造爆款笔记"

如果 Skill 正确触发，Claude 会自动加载小红书营销策略知识库。

## 配合 MCP 工具使用

如果已安装 `xiaohongshu-mcp`，本 Skill 可以：
- 通过 MCP 工具直接发布内容到小红书
- 检查登录状态
- 配合 `/xiaohongshu-digest` 命令抓取热点内容

### 安装 xiaohongshu-mcp

参考 xiaohongshu-mcp 项目的安装说明，将 MCP server 配置添加到 Claude Code settings 中。

## 首次使用

1. 打开 `MEMORY.md`，填写账号基础信息
2. 根据账号阶段调整 `content-calendar.md` 中的发布频率
3. 阅读 `SOUL.md`，根据需要调整营销顾问的人设和风格
4. 开始第一次对话："帮我诊断当前账号状态，制定运营策略"

## 文件说明

| 文件 | 用途 | 更新方式 |
|------|------|----------|
| `SOUL.md` | Agent 人设定义 | 手动调整 |
| `AGENTS.md` | Agent 行为规则 | 手动调整 |
| `MEMORY.md` | 运营记忆数据 | Agent 自动更新 |
| `HEARTBEAT.md` | 自主调度规则 | 手动调整 |
| `content-calendar.md` | 内容发布计划 | Agent 自动更新 |
| `skills/xhs-marketing-strategy/` | Skill 知识库 | 随版本更新 |
| `templates/` | 可复用模板 | 随版本更新 |
| `rules/` | 策略规则 | 随版本更新 |
