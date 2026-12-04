# 个人品牌官网日常维护操作手册 (byeddyliu.com)

本网站（官方域名：`https://byeddyliu.com`）采用严格的 **内容与代码分离（Content-Code Separation）** 架构，并专为 **$0 零成本纯静态托管（Cloudflare Pages）** 优化。日常更新战绩数据、增长案例、研究项目、简历链接及中英双语专栏文章，**均无需修改任何 React 组件或页面代码**。

---

## 1. 核心目录与职责一览

| 路径 | 用途说明 | 修改频率 |
| :--- | :--- | :--- |
| `config/site.ts` | 官网域名 (`https://byeddyliu.com`)、CV 下载链接、联系方式 (`hello@byeddyliu.com` / `toread001s@gmail.com`)、ArcGIS 嵌入链接、Web3Forms `ACCESS_KEY` | 按需更新 |
| `data/metrics.json` | 首页 4 大核心 KPI 卡片数字及 Recharts 图表数据集（中英双语） | 每周 / 随时 |
| `data/playbooks.json` | 增长实验室双案例（T-14~T+1 时间轴、HK$8,000 预算分配、Ucircle 5 步闭环） | 按需扩充 |
| `data/research.json` | 空间叙事项目、国会山单页简报及可筛选研究项目库（AI / 跨境 GTM / ESG） | 按需扩充 |
| `content/dispatch/*.mdx` | 个人 IP 深度洞察文章（YAML 元数据 + 中英双语正文） | 每周 / 日常更新 |
| `next.config.mjs` | 已配置 `output: 'export'` 与 `images: { unoptimized: true }`，直接生成 `/out` 纯静态文件 | 无需改动 |
| `public/docs/` | 建议存放中英文 PDF 简历（如 `Haoyi-Liu-CV-EN.pdf`） | 按需替换 |

---

## 2. 如何新增一篇中英双语 MDX 洞察文章

1. 在 `content/dispatch/` 目录下新建一个英文短横线命名的 `.mdx` 文件，例如：
   `content/dispatch/hk-family-office-gtm.mdx`（文件名即 URL 路径 `/dispatch/hk-family-office-gtm/`）。
2. 按以下标准模板填写 YAML Frontmatter 与双语正文分隔标记：

```mdx
---
title_en: "Your English Headline Here"
title_zh: "你的中文标题写在这里"
date: "2026-12-05"
category: "Cross-Border Growth"
category_zh: "跨境增长实战"
summary_en: "1-2 sentence executive summary in English."
summary_zh: "1-2 句中文核心摘要，将显示在列表卡片与文章头部。"
readingTime: "6 min"
featured: true
---

<!-- lang:en -->

## First Section Heading

Write English Markdown/MDX body here. Supports tables, `inline code`, and > callout quotes.

<!-- lang:zh -->

## 第一部分标题

在这里编写中文深度长文。文章右侧目录（TOC）会自动提取所有 `##` 和 `###` 标题并生成中英各自独立的锚点跳转。
```

> **提示：** 若希望文章显示在首页精选区，请将 `featured` 设为 `true`；若仅归档在 `/dispatch` 列表页，设为 `false` 即可。

---

## 3. 如何快速更新 KPI 数字与图表 (`data/metrics.json`)

打开 `data/metrics.json`，找到 `kpis` 数组中对应的卡片对象：
- 修改 `value`（例如将 `"15,000+"` 改为 `"18,500+"`）；
- 修改 `delta.en` / `delta.zh` 与 `description.en` / `description.zh`；
- 按需增删 `data` 数组中的坐标点，Recharts 柱状图、环形图、趋势面积图与转化漏斗会自动重绘。

---

## 4. 如何配置 Web3Forms、PDF 简历与 ArcGIS StoryMap (`config/site.ts`)

1. **Web3Forms 永久免费表单配置**：
   - 前往 [web3forms.com](https://web3forms.com/) 输入接收邮箱 `hello@byeddyliu.com` 免费获取 `Access Key`（无需信用卡、无需后端服务器）。
   - 打开 `config/site.ts`，将 `WEB3FORMS_ACCESS_KEY` 的占位符 `"YOUR_WEB3FORMS_ACCESS_KEY"` 替换为你的真实 Key。
2. **PDF 简历下载**：将最新中英文简历 PDF 放入 `public/docs/` 目录，确保文件名与 `config/site.ts` 中的 `downloads.cvEnUrl` 和 `downloads.cvZhUrl` 一致；或直接替换为外链。
3. **Esri ArcGIS StoryMap 实时嵌入**：在 `config/site.ts` 顶部将 `ARCGIS_EMBED_URL` 替换为公开的 StoryMap 嵌入链接（例如 `"https://storymaps.arcgis.com/stories/xxxxxxxx"`）。当该值为空字符串 `""` 时，页面会自动展示优雅的三部曲交互预览卡片。
4. **全屏封面背景图替换**：在 `config/site.ts` 顶部修改 `HERO_IMAGE_URL`（支持高清建筑/海岸摄影外链或 `/images/...` 本地路径）即可一键更换首页 `100vh` 视觉背景图。
5. **反爬虫电话保护**：电话号码在 `config/site.ts` 中以分段数组形式存储（`parts`），SSR 静态 HTML 中不会暴露完整明文号码，仅在访客点击“Reveal / 查看”后才在前端动态拼接。

---

## 5. 本地预览与 Cloudflare Pages $0 免费自动部署

### 本地检查与预览
```bash
# 1. 类型检查
npx tsc --noEmit

# 2. 代码规范检查
npm run lint

# 3. 本地开发实时预览
npm run dev

# 4. 生成纯静态构建产物（输出至 out/ 目录）
npm run build
```

### Cloudflare Pages 零成本托管步骤
1. 将代码推送至 GitHub 仓库。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 构建配置填写：
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. 绑定自定义域名 `byeddyliu.com`（开启 HTTPS 强制跳转即可）。此后每次 `git push` 到 `main` 分支，Cloudflare Pages 会自动构建并发布全球边缘 CDN 缓存。
