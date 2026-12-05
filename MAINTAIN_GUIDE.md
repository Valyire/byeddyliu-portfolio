# byeddyliu.com 站点内容与媒体日常维护指南

本站点（`https://byeddyliu.com`）采用 **内容与代码分离（Content-Code Separation）** 架构，面向 Cloudflare Pages 纯静态托管（`output: 'export'`、`trailingSlash: true`）构建。日常新增随笔、补充案例长文与实证图版、或调整书架条目，**均无需修改 React 页面结构**。

---

## 1. 核心数据与内容文件

| 路径 | 用途说明 |
| :--- | :--- |
| `config/site.ts` | 全局品牌名（`Eddy Liu` / `刘浩一`）、导航下拉菜单、Hero 背景图与第一人称简介、`now`（近期在读/研究/开发状态）、首页右侧 `featuredWorks` 索引列表、ArcGIS 嵌入链接、Web3Forms `ACCESS_KEY` 及 CV 路径 |
| `data/research.json` | `/research` 概览、长期研究议程、完整案例长文（`costs-of-war`、`south-china-sea`、`fast-fashion-framing`、`chinese-middle-class`）与论文档案 |
| `data/ventures.json` | `/ventures` 概览及 Ucircle、北美与湾区田野、DHEAfrica 跨国医疗项目长文案例 |
| `data/lab.json` | `/lab` 概览及 Diplosync、OSINT Nexus 与编辑工艺长文案例 |
| `data/curations.json` | `/notes/curations` 美术馆观察、决策模型与手边书单 |
| `data/about.json` | `/about` 个人自述、教育经历、三轨履历与技术/语言栈 |
| `content/notes/*.mdx` | `/notes/essays/[slug]` 中英双语长文随笔（YAML 元数据 + `<!-- lang:en -->` / `<!-- lang:zh -->`） |

---

## 2. 案例详情页标准结构字段（Research / Ventures / Lab）

每条研究、实践或实验室案例均支持以下结构化字段，可直接在对应 JSON 中增补：

- `role`: `{ "en": "...", "zh": "..." }` — 本人在项目中的具体职责。
- `methods`: `{ "en": [...], "zh": [...] }` — 顶部信息条中的纯文本方法与工具清单。
- `narrative`: `{ context, methodology, findings, reflection }` — 长文案例的四段核心叙事（问题缘起 / 田野方法 / 实证发现 / 复盘余思）。
- `methodologySteps` / `keyFindings` / `pullQuote` / `marginNotes` — 流程拆解、要点结论、正文字引（Pull-Quote）及右侧页边注记。
- `galleryImages`: `[{ "src": "/images/...", "caption_en": "...", "caption_zh": "..." }]` — 高清原始图版画廊；若暂时先写了图注但图版文件尚未上传，留空 `src: ""` 页面会自动展示克制的线框占位，不会出现碎图。
- `externalLinks` / `pdfUrl` — 外链（如 Watson Institute 原页面）与可下载 PDF 链接。

---

## 3. 本地图片目录 (`public/images/`)

全站图片已脱离第三方外链，托管于 Cloudflare Pages CDN：

- `public/images/editorial/`：全站跨太平洋纪实胶片质感封面（Hero、首页预览、各专题封面及 `/about` 竖版走廊画框）。
- `public/images/research/`：真实学术成果图版（如 `cow-storymap-cover.jpg`、两份 Watson Institute 单页政策工具包）。

---

## 4. 如何新增一篇中英双语 MDX 随笔

1. 在 `content/notes/` 下新建文件，例如 `content/notes/hong-kong-urbanism.mdx`。
2. 使用如下模板：

```mdx
---
title_en: "Your English Essay Title"
title_zh: "你的中文随笔标题"
date: "2026-12-05"
category: "Fieldwork Essay"
category_zh: "田野观察"
summary_en: "One or two concrete sentences."
summary_zh: "一两句朴实具体的中文摘要。"
readingTime: "6 min"
featured: true
---

<!-- lang:en -->

## Section Heading

Write English prose here.

<!-- lang:zh -->

## 第一节标题

在此撰写中文正文，右侧目录会自动提取中英文锚点。
```

---

## 5. 本地验证与 Git 自动部署

```bash
npx tsc --noEmit
npm run lint
npm run build
```

执行 `git push origin main` 后，Cloudflare Pages（项目 `byeddyliu`，输出目录 `out`）会自动编译并上线全站 27 个静态路由。
