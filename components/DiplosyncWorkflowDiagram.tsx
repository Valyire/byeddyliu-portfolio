"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

export function DiplosyncWorkflowDiagram() {
  const { lang } = useLanguage();

  const pillars = [
    {
      index: "01",
      title:
        lang === "en"
          ? "Search-Grounded Analysis"
          : "实时检索锚定分析（Search-Grounded Analysis）",
      detail:
        lang === "en"
          ? "Anchors factual, treaty, and chronological claims directly to live retrieved sources—preventing models from relying on unverified parametric memory."
          : "在生成分析前强制将事件时间线、条约措辞与政策统计锚定到实时检索的一手信源，避免依赖容易过时或产生幻觉的静态模型记忆。",
    },
    {
      index: "02",
      title:
        lang === "en"
          ? "Deep Reasoning for Geopolitical Strategy"
          : "地缘政治战略深度推理（Deep Strategic Reasoning）",
      detail:
        lang === "en"
          ? "Structures multi-variable strategic trade-offs—balancing alliance commitments, economic corridors, and domestic constraints—within International Relations frameworks rather than generic chat replies."
          : "围绕国际关系理论与政策约束条件拆解多变量战略博弈（安全关切、国际法条文与区域多边均衡），替代泛泛而谈的日常对话式摘要。",
    },
    {
      index: "03",
      title:
        lang === "en"
          ? "Context-Aware Writing Organization"
          : "上下文感知的学术写作组织（Context-Aware Writing）",
      detail:
        lang === "en"
          ? "Organizes fragmented primary readings, bilingual policy notes, and counter-arguments cleanly into structured academic papers and executive policy briefs."
          : "将零散的一手文献、智库简报与正反论据梳理进清晰章节骨架，平稳过渡到严谨的英文或双语学术论文及政策备忘录成稿。",
    },
  ];

  return (
    <figure className="my-12 border-y border-[var(--hairline)]">
      <div className="py-5 border-b border-[var(--hairline)] flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
          {lang === "en"
            ? "Three-Pillar Workspace Architecture"
            : "Diplosync 三大核心功能支柱"}
        </figcaption>
        <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
          Google AI Studio · Prototype
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
        {pillars.map((p) => (
          <div
            key={p.index}
            className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 space-y-2.5"
          >
            <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
              {p.index}
            </div>
            <h3 className="font-editorial text-xl text-[#161615] dark:text-[#EFECE6] leading-snug">
              {p.title}
            </h3>
            <p className="text-[13.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
              {p.detail}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}
