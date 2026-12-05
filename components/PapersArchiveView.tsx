"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import researchData from "@/data/research.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function PapersArchiveView() {
  const { lang } = useLanguage();
  const { papers } = researchData;

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Research" : "返回研究总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-12">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "Empirical Archive" : "实证研究与政策档案"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Empirical Papers & Policy Memos"
            : "实证论文与政策研究报告"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Quantitative studies, UN policy memos, conference manuscripts, and California environmental briefs."
            : "涵盖联合国政策备忘录、CSA 会议论文、中国中产定量专论与加州流域环境治理简报。"}
        </p>
      </header>

      <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
        {papers.map((paper) => (
          <article
            key={paper.id}
            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-4 space-y-1">
              <div className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
                {paper.year}
              </div>
              <div className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {paper.venue[lang]}
              </div>
              <div className="pt-2 text-xs text-[#6B6862]/80 dark:text-[#9B968E]/80">
                {paper.methods[lang].join(" · ")}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3 max-w-[65ch]">
              <h2 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6] leading-snug">
                {paper.title[lang]}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {paper.abstract[lang]}
              </p>
              {paper.slug && (
                <div className="pt-1">
                  <Link
                    href={`/research/${paper.slug}`}
                    className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline underline-offset-4"
                  >
                    {lang === "en" ? "Read full case study →" : "阅读完整研究 →"}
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
