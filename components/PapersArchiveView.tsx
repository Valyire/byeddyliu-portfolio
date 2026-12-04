"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import researchData from "@/data/research.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function PapersArchiveView() {
  const { lang } = useLanguage();
  const { papers } = researchData;

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Research" : "返回研究总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "EMPIRICAL ARCHIVE" : "实证研究与政策档案"}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
          {lang === "en"
            ? "Empirical Papers & Policy"
            : "实证论文与政策研究报告"}
        </h1>
        <p className="text-sm sm:text-base text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Quantitative studies, UN policy memoranda, conference manuscripts, and California environmental governance briefs."
            : "涵盖联合国政策备忘录、CSA 会议论文、中国中产定量专论与加州流域环境治理简报。"}
        </p>
      </header>

      <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
        {papers.map((paper, idx) => (
          <article
            key={paper.id}
            className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-3 space-y-1">
              <div className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                0{idx + 1} · {paper.year}
              </div>
              <div className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                {paper.venue[lang]}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] leading-snug">
                {paper.title[lang]}
              </h2>
              <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {paper.abstract[lang]}
              </p>
              {paper.slug && (
                <div className="pt-1">
                  <Link
                    href={`/research/${paper.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] hover:underline"
                  >
                    <span>
                      {lang === "en" ? "Read Full Study" : "阅读完整研究"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
              {paper.methods[lang].map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[10px] text-[#6B6862] dark:text-[#9B968E]"
                >
                  {m}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PageFade>
  );
}
