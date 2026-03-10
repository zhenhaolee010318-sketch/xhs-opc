# 小红书营销策略 Skill

小红书全栈营销策略顾问 — 基于 OpenClaw + Claude Code Skill 架构，提供从账号冷启动到成熟变现的全方位运营指导。

## 功能

- **账号诊断**：分析账号阶段，匹配对应策略
- **内容策略**：选题规划、标题优化、封面设计、内容结构
- **算法理解**：CES评分、流量池机制、搜索排名
- **互动运营**：评论管理、粉丝维护、社群转化
- **增长分析**：数据复盘、爆款复制、竞品分析
- **变现路径**：品牌合作、好物推荐、直播带货

## 项目结构

```
xhs-marketing-strategy/
├── SOUL.md                       # Agent 人设定义
├── AGENTS.md                     # Agent 行为规则
├── MEMORY.md                     # 运营记忆（运行时更新）
├── HEARTBEAT.md                  # 自主调度规则
├── content-calendar.md           # 内容发布计划
├── SETUP.md                      # 安装指南
├── skills/xhs-marketing-strategy/
│   ├── SKILL.md                  # Skill 入口文件
│   └── references/               # 策略知识库（8个文件）
├── templates/                    # 可复用模板（6个文件）
├── rules/                        # 策略规则（15个文件）
└── .claude/settings.local.json   # Claude Code 配置
```

## 快速开始

详见 [SETUP.md](./SETUP.md)

```bash
# 在 Claude Code 项目中安装
npx skills add https://github.com/<your-username>/xhs-marketing-strategy

# 或手动安装
cp -r skills/xhs-marketing-strategy ~/.agents/skills/xhs-marketing-strategy
```

## 配合工具

- **xiaohongshu-mcp**：小红书内容发布 MCP 服务
- **xiaohongshu-digest**：热点内容抓取和推文生成

## 策略规则

### 内容策略
| 规则 | 影响级别 |
|------|---------|
| 标题和首图决定80%的流量 | CRITICAL |
| 图片质量是第一语言 | CRITICAL |
| 经过验证的标题公式 | CRITICAL |
| 借势热点放大曝光 | HIGH |
| 保持稳定发布节奏 | HIGH |

### 互动运营
| 规则 | 影响级别 |
|------|---------|
| 发布后1小时黄金互动期 | CRITICAL |
| 粉丝到社群的转化路径 | HIGH |
| 跨平台引流策略 | MEDIUM |

### 增长策略
| 规则 | 影响级别 |
|------|---------|
| 数据驱动内容迭代 | HIGH |
| 识别和复制爆款模式 | HIGH |
| 浏览到关注的转化漏斗 | HIGH |
| 互推合作加速破圈 | MEDIUM |

### 变现路径
| 规则 | 影响级别 |
|------|---------|
| 品牌合作从0到1 | HIGH |
| 好物推荐与佣金变现 | MEDIUM |
| 直播带货启动与优化 | MEDIUM |

## 致谢

本项目的工作区架构（SOUL.md、AGENTS.md、MEMORY.md、HEARTBEAT.md）深受 [**OPC**](https://github.com/caterpi11ar/OPC) 项目的启发。OPC 是一套成熟的小红书 AI 自主运营系统，开创性地将 Agent 人设定义、行为规则、运营记忆和自主调度融为一体，为 AI 驱动的社交媒体运营提供了优秀的范式。感谢 [@caterpi11ar](https://github.com/caterpi11ar) 的开源贡献。

同时感谢 [**skill-creator**](https://github.com/aiskillstore/marketplace)（by Anthropic）提供的 Skill 规范和工具链，使本项目得以遵循标准化的 Skill 架构。

## 许可

MIT
