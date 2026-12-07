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
      en: "Esri ArcGIS Spatial Storytelling",
      zh: "Esri ArcGIS 空间叙事架构",
    },
    description: {
      en: "Reusable StoryMap templates developed for Brown University's Costs of War Project—translating 1,500+ R records and 500+ longitudinal Excel defense-and-labor tables into a three-part interactive public resource linking federal budget allocations, sectoral job multipliers, and deficit-reduction pathways.",
      zh: "为布朗大学沃森研究所 Costs of War 项目构建的可复用 Esri ArcGIS StoryMap 模板：将逾 1,500 条 R 语言清洗记录与 500 余份纵向财政就业 Excel 序列转化为涵盖预算分布、分部门就业乘数与赤字路径的三章节公开交互资源。",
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
      en: "Scholarly Manuscript & Editorial Practice",
      zh: "同行评审期刊编审与事实核验实践",
    },
    description: {
      en: "Part-Time Editorial Assistant at the Asian Journal of Urology (Shanghai)—screening incoming English medical manuscripts, verifying methodological and statistical consistency prior to peer review, compiling academic conference archives, and running audience-driven topic planning.",
      zh: "于上海《Asian Journal of Urology》担任兼职英文学术编辑助理，负责英文医学投稿的初筛审读、方法表与数据事实一致性校验、学术会议档案整理以及面向医学读者的专题选题策划。",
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
      en: "Multi-Channel Policy Publishing",
      zh: "四端政策专栏出版与学者讲座策展",
    },
    description: {
      en: "Co-Founder and Vice President of the UC Davis Brick Seminar Club—designing and operating a four-channel editorial publishing workflow across Instagram, X, WeChat, and the web alongside Political Science department faculty lecture programming.",
      zh: "作为 UC Davis Brick Seminar Club 联合创始人兼副主席，统筹搭建涵盖 Instagram、X、微信公众号与网页端的四端数字学术发布体系，并协助政治科学系开展教授专题讲座策展与外联工作。",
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
