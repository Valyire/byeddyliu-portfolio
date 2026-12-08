"use client";

import React from "react";
import Link from "next/link";
import researchData from "@/data/research.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function ResearchIndexView() {
  const { lang } = useLanguage();
  const { overview, caseStudies, papers } = researchData;
  const featuredCase = caseStudies[0];

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      {/* Masthead with Historic Library Photograph */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-14 border-b border-[var(--hairline)]">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
            {overview.eyebrow[lang]}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12]">
            {overview.title[lang]}
          </h1>
          <p className="max-w-2xl text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
            {overview.subtitle[lang]}
          </p>
        </div>

        {overview.coverImage && (
          <div className="lg:col-span-5">
            <figure className="space-y-2 max-w-sm lg:ml-auto">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#ECE8E0] dark:bg-[#1A1917]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={overview.coverImage}
                  alt={overview.title[lang]}
                  className="h-full w-full object-cover saturate-[0.94] contrast-[0.98]"
                />
              </div>
              <figcaption className="text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en"
                  ? "Special collections library archive."
                  : "历史特藏图书馆档案空间。"}
              </figcaption>
            </figure>
          </div>
        )}
      </header>

      {/* Research Agenda — Unified Academic Narrative & Three Pillars */}
      <section id="agenda" className="scroll-mt-24 py-16 border-b border-[var(--hairline)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
              {overview.agenda.eyebrow[lang]}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
              {overview.agenda.title[lang]}
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
              {overview.agenda.intro[lang]}
            </p>
            <div className="pt-2">
              <Link
                href="/notes/essays/infrastructure-and-carbon-lock-in"
                className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline underline-offset-4 hover:opacity-80"
              >
                {lang === "en"
                  ? "Companion Essay: Infrastructure as Destiny →"
                  : "延伸随笔：《基础设施即路径》→"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {overview.agenda.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-4 font-editorial text-xl text-[#161615] dark:text-[#EFECE6]">
                  <span className="text-xs font-mono text-[#7C2D36] dark:text-[#C05A66] mr-2">
                    {pillar.index}.
                  </span>
                  {pillar.title[lang]}
                </div>
                <p className="sm:col-span-8 text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--hairline)] pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en" ? "Methodological Toolkit" : "实证方法与工具矩阵"}
            </h3>
            <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
              {lang === "en" ? "Methods → Deliverables" : "方法 → 产出映射"}
            </span>
          </div>
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {[
              {
                method: {
                  en: "R / RStudio & Advanced Excel",
                  zh: "R / RStudio 与高阶 Excel",
                },
                output: {
                  en: "1:1 dataset verification (1,500+ records in R, 500+ in Excel) and longitudinal survey reconciliation.",
                  zh: "1:1 数据集逐行核验（R 中 1,500+ 条、Excel 中 500+ 条）及跨期问卷口径对齐。",
                },
              },
              {
                method: {
                  en: "Esri ArcGIS StoryMaps",
                  zh: "Esri ArcGIS StoryMaps",
                },
                output: {
                  en: "Multi-part spatial policy storytelling pairing audited fiscal tables with interactive public navigation.",
                  zh: "三部曲交互式空间政策叙事，兼顾统计表脚注溯源与公众可检索架构。",
                },
              },
              {
                method: {
                  en: "Qualitative Framing Audit",
                  zh: "质性媒介框架编码审计",
                },
                output: {
                  en: "4×5 theoretical codebooks tracking longitudinal ESG and political-economy news shifts (2017–2023).",
                  zh: "构建 4×5 操作编码矩阵追踪疫情前后全球快时尚 ESG 叙事与外包争议迁移。",
                },
              },
              {
                method: {
                  en: "Bilingual OSINT & Stakeholder CRM",
                  zh: "双语开源情报与外联 CRM",
                },
                output: {
                  en: "Regulatory rule-tracking, D.C. think-tank/media outreach databases, and verifiable primary source synthesis.",
                  zh: "加州流域与海事法规追踪、华盛顿智库及政策媒体外联库与一手文献归因检索。",
                },
              },
            ].map((row) => (
              <div
                key={row.method.en}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4 text-xs font-mono text-[#7C2D36] dark:text-[#C05A66]">
                  {row.method[lang]}
                </div>
                <div className="sm:col-span-8 text-[14px] leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {row.output[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <figure className="mt-14 border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/research/bay-delta-governance-map.jpg"
            alt={
              lang === "en"
                ? "Cartographic governance framework schematic — Sacramento–San Joaquin Bay-Delta protected areas, critical habitat corridors, and estuary flow channels."
                : "加州海湾三角洲（Bay-Delta）保护区、关键栖息地与河道治理空间框架示意。"
            }
            className="w-full h-auto block"
          />
          <figcaption className="border-t border-[var(--hairline)] px-4 py-3.5 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            <span className="font-mono text-[#7C2D36] dark:text-[#C05A66] mr-2">
              {lang === "en" ? "Map 01." : "图版 01."}
            </span>
            {lang === "en"
              ? "Cartographic governance framework schematic — Sacramento–San Joaquin Bay-Delta protected areas, critical habitat corridors, and estuary flow channels."
              : "加州海湾三角洲（Bay-Delta）保护区、关键栖息地与河道治理空间框架示意。"}
          </figcaption>
        </figure>
      </section>

      {/* Featured Case Study: Costs of War (Clean Typographic Summary Row) */}
      {featuredCase && (
        <section className="py-14 border-b border-[var(--hairline)]">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
              {featuredCase.institution[lang]} · {featuredCase.period}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
              <Link
                href={`/research/${featuredCase.slug}`}
                className="hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
              >
                {featuredCase.title[lang]}
              </Link>
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
              {featuredCase.subtitle[lang]}
            </p>
            <div className="pt-1">
              <Link
                href={`/research/${featuredCase.slug}`}
                className="text-xs text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66] transition-colors"
              >
                {lang === "en" ? "Open spatial case study →" : "阅读完整空间研究 →"}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Selected Monographs & Papers */}
      <section className="pt-16">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-8">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en"
              ? "Monographs, Policy Memos & Papers"
              : "实证专论、政策备忘录与会议研究"}
          </h2>
          <Link
            href="/research/papers"
            className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline underline-offset-4"
          >
            {lang === "en" ? "Full archive" : "全部实证论文档案"}
          </Link>
        </div>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {papers.map((paper) => (
            <Link
              key={paper.id}
              href={paper.slug ? `/research/${paper.slug}` : "/research/papers"}
              className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors px-2 -mx-2"
            >
              <div className="md:col-span-4 text-xs text-[#6B6862] dark:text-[#9B968E]">
                {paper.year} · {paper.venue[lang]}
              </div>
              <div className="md:col-span-8 font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                {paper.title[lang]}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageFade>
  );
}
