"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

const ARTIFACT_CHAPTERS = [
  {
    index: "01",
    period: "Spring 2025",
    category: {
      en: "Spatial Cartography · Brown University",
      zh: "空间制图与公共产品 · 布朗大学",
    },
    title: {
      en: "Esri ArcGIS Spatial Storytelling & Visual Production",
      zh: "Esri ArcGIS 空间叙事架构与视觉制作",
    },
    description: {
      en: "For Brown University's Costs of War Project, processed 1,500+ empirical records in R and verified 500+ records in Excel line-for-line against Dr. Heidi Peltier's labor-multiplier tables before translating the findings into an evergreen three-part Esri ArcGIS StoryMap. Each chapter connects directly from cover navigation links—covering post-9/11 Federal Budget Allocation, Defense vs. Clean Energy/Healthcare Job Multipliers, and Deficit-Reduction Pathways. Visual dissemination across Capitol Hill toolkits and symposium outreach was paired with Adobe Premiere Pro and After Effects editing so time-constrained policy audiences could absorb structural contrasts without statistical fatigue.",
      zh: "在布朗大学沃森研究所 Costs of War 项目中，于 R 中处理 1,500+ 条数据记录并在 Excel 中核验 500+ 条数据记录，对照 Dr. Heidi Peltier 实证就业乘数表完成逐行校验后，搭建了可长期更新的三部曲 Esri ArcGIS StoryMap。封面导航直达联邦预算分布、国防与清洁能源/医疗就业乘数对比及赤字削减路径三大部分。此外，结合 Adobe Premiere Pro 与 After Effects 开展公共政策研讨会及衍生短片剪辑制作，令繁忙的立法幕僚与公众能够不依赖冗长附录快速掌握核心结论。"
    },
    href: "/research/costs-of-war",
    linkLabel: {
      en: "Inspect live Costs of War StoryMap →",
      zh: "查看 Costs of War 交互空间研究 →",
    },
  },
  {
    index: "02",
    period: "Apr – Aug 2020",
    category: {
      en: "Scholarly Publishing · Shanghai",
      zh: "学术期刊编务 · 上海",
    },
    title: {
      en: "Scholarly Manuscript & Peer-Review Practice",
      zh: "《Asian Journal of Urology》编审与同行评审流程训练",
    },
    description: {
      en: "Served as Part-Time Editorial Assistant at the Asian Journal of Urology in Shanghai between April and August 2020, screening incoming English clinical and academic manuscripts for structural coherence, table alignment, and citation accuracy prior to external peer review. Alongside manuscript triage, compiled international urological conference and forum archives with accompanying visual records while tracking disciplinary readership trends to inform special-topic editorial planning. Those five months established my enduring baseline for statistical provenance and disciplined formatting under formal peer-review standards.",
      zh: "2020 年 4 至 8 月于上海担任《Asian Journal of Urology》兼职英文学术编辑助理，承担国际英文临床及医学研究稿件送外审前的结构完整性、统计学表格口径与引文格式初筛。同期整理国际专业学术会议及论坛档案与视觉资料留存，并结合学科与临床受众趋势协助编辑部开展专题选题策划。这段工作确立了我日后处理一切实证文本时对数据溯源与克制版式的基本纪律。"
    },
    href: "",
    linkLabel: { en: "", zh: "" },
  },
  {
    index: "03",
    period: "Dec 2022 – Apr 2024",
    category: {
      en: "Departmental Outreach · UC Davis",
      zh: "跨渠道学术传播 · 加州大学戴维斯分校",
    },
    title: {
      en: "Campus Geopolitics & 4-Channel Publishing",
      zh: "UC Davis Brick Seminar 四端政策出版与学者策展",
    },
    description: {
      en: "Co-Founder, 2023 Vice President, and Head of Social Media for the UC Davis Brick Seminar Club from December 2022 through April 2024, managing a synchronized four-channel editorial pipeline across Instagram, X, WeChat Official Account, and our campus web portal (aggielife.ucdavis.edu/brick/home/). Beyond campus digital publishing, partnered directly with faculty in the UC Davis Department of Political Science to curate guest security lectures and public roundtables—translating academic research on naval capacity, modern force integration, and regional crises into sober, readable public briefings.",
      zh: "2022 年 12 月至 2024 年 4 月期间担任 UC Davis Brick Seminar 学术社团联合创始人、2023 年度副主席兼新媒体主编，主导横跨 Instagram、X、微信公众号及校园官网端口（aggielife.ucdavis.edu/brick/home/）的四端同步内容发行。社团同时与 UC Davis 政治科学系教授深度联动策划线下专题讲座与圆桌对谈，将海军造船产能、合成部队演进等前沿和平与安全议题转化为非专业受众亦可准确读懂的严肃简报。"
    },
    href: "",
    linkLabel: { en: "", zh: "" },
  },
];

export function LabArtifactsView() {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Lab" : "返回数字实验室"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-14">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "Spatial & Editorial Craft" : "空间制图与学术编务"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Spatial Storytelling & Academic Editorial Practice"
            : "ArcGIS 空间叙事与学术期刊编辑训练"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Three stages of restrained communication discipline across interactive cartography, peer-reviewed manuscript screening, and multi-channel policy publishing."
            : "从上海同行评审医学期刊初审、戴维斯四端学术专栏协调，到布朗大学交互式 Esri ArcGIS StoryMaps 的三段专业表达训练。"}
        </p>
      </header>

      <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
        {ARTIFACT_CHAPTERS.map((chapter) => (
          <article
            key={chapter.index}
            className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-4 space-y-1.5">
              <div className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                {chapter.index} · {chapter.period}
              </div>
              <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                {chapter.category[lang]}
              </div>
            </div>

            <div className="lg:col-span-8 max-w-[68ch] space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
                {chapter.title[lang]}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {chapter.description[lang]}
              </p>
              {chapter.href && (
                <div className="pt-1">
                  <Link
                    href={chapter.href}
                    className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline underline-offset-4 hover:opacity-80"
                  >
                    {chapter.linkLabel[lang]}
                  </Link>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </PageFade>
  );
}
