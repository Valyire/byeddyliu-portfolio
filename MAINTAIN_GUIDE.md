# byeddyliu.com 多页面画廊站点日常维护指南

本站点（`https://byeddyliu.com`）采用严格的 **内容与代码分离（Content-Code Separation）** 架构，面向 Cloudflare Pages 纯静态托管（`output: 'export'`、`trailingSlash: true`）构建。日常新增随笔、更新研究案例、调整策展书单或替换封面影像，**均无需修改 React 页面或导航组件代码**。

---

## 1. 核心目录结构

| 路径 | 用途说明 |
| :--- | :--- |
| `config/site.ts` | 全局品牌名称（`Eddy Liu` / `刘浩一`）、导航与下拉菜单结构、首页 Hero 背景图 `HERO_IMAGE_URL`、4 大入口卡片配图、ArcGIS StoryMap 嵌入链接、Web3Forms `ACCESS_KEY` 及 CV 下载路径 |
| `data/research.json` | 研究总览、核心研究议程（`#agenda`）、Costs of War 空间案例与 4 篇实证论文档案 |
| `data/ventures.json` | Ucircle、北美与湾区田野调研、DHEAfrica 跨国供应链三个专页的中英双语叙事与配图 |
| `data/lab.json` | Diplosync、OSINT Nexus 与空间/学术编辑工艺三个数字实验室专页数据 |
| `data/curations.json` | `/notes/curations` 的三大策展架（Art & Exhibitions、Systems & Strategy、Reading List） |
| `data/about.json` | `/about` 页面人像图、亚太与北美双语个人自述、教育背景、技术栈与语言 |
| `content/notes/*.mdx` | `/notes/essays/[slug]` 中英双语长文随笔（YAML 元数据 + `<!-- lang:en -->` / `<!-- lang:zh -->`） |

---

## 2. 如何新增一篇中英双语 MDX 随笔

1. 在 `content/notes/` 目录下新建英文短横线命名的 `.mdx` 文件，例如 `content/notes/hong-kong-urbanism.mdx`。
2. 按以下模板写入 YAML Frontmatter 与双语正文：

```mdx
---
title_en: "Your English Essay Title"
title_zh: "你的中文随笔标题"
date: "2026-12-05"
category: "Fieldwork Essay"
category_zh: "田野观察"
summary_en: "A calm 1-2 sentence summary."
summary_zh: "一两句简明扼要的中文摘要。"
readingTime: "6 min"
featured: true
---

<!-- lang:en -->

## Section Heading

Write English prose here.

<!-- lang:zh -->

## 第一节标题

在此撰写中文正文。右侧目录（TOC）会自动为英文与中文分别提取锚点。
```

---

## 3. 配置 ArcGIS StoryMap、Hero 影像与 Web3Forms (`config/site.ts`)

1. **替换首页 100vh 背景图**：修改 `config/site.ts` 顶部的 `HERO_IMAGE_URL`（默认指向 `/images/editorial/hero-pacific-harbor.jpg`）。
2. **本地图片托管目录**：全站画廊摄影与真实研究图版均托管于 `public/images/`，打包后随站点部署在 Cloudflare Pages CDN，无需依赖第三方图床：
   - `public/images/editorial/`：全站跨太平洋纪实胶片质感封面（Hero、4 大入口卡片、研究/实践/实验室专题封面及 `/about` 竖版画廊图）。
   - `public/images/research/`：真实学术 deliverables 图版（如 `/research/costs-of-war` 页面的 Esri ArcGIS StoryMap 封面与 Watson Institute 专题政策工具包单页简报），在 `data/research.json` 的 `exhibits` 数组增删即可。
3. **嵌入 Esri ArcGIS StoryMap**：在 `config/site.ts` 填入公开 StoryMap 嵌入链接至 `ARCGIS_EMBED_URL`，`/research/costs-of-war` 页面的全宽画框将自动切换为实时交互 `<iframe>`。
4. **启用 Web3Forms 免费表单**：前往 [web3forms.com](https://web3forms.com/) 为 `hello@byeddyliu.com` 申请免费 Key，替换 `WEB3FORMS_ACCESS_KEY`。

---

## 4. 本地验证与 Git 自动部署

```bash
# 类型检查
npx tsc --noEmit

# 代码规范检查
npm run lint

# 生成纯静态产物（输出至 out/）
npm run build
```

执行 `git push origin main` 后，Cloudflare Pages（项目 `byeddyliu`，输出目录 `out`）会自动编译并发布全站所有静态路由。
