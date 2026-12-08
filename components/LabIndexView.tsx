"use client";

import React from "react";
import Link from "next/link";
import labData from "@/data/lab.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function LabIndexView() {
  const { lang } = useLanguage();
  const { overview, artifacts } = labData;

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
            {overview.eyebrow[lang]}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12]">
            {overview.title[lang]}
          </h1>
          <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
            {overview.subtitle[lang]}
          </p>
          <div className="pt-4 border-t border-[var(--hairline)] space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
              {lang === "en" ? "Builder's Note" : "构建手记"}
            </div>
            <p className="text-xs leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
              {lang === "en"
                ? "Why custom workflows matter for empirical policy and market research: automate signal ingestion, deduplication, and structural indexing while keeping source weighting and analytical judgment strictly human."
                : "定制轻量级研究工具的出发点很直接：把跨语种抓取、去重与文献结构索引交由程序自动运行，把信源权重判断与最终策略定夺严格保留给研究者本人。"}
            </p>
          </div>
        </aside>

        <div className="lg:col-span-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {artifacts.map((item) => (
            <Link
              key={item.slug}
              href={`/lab/${item.slug}`}
              className="group block py-8 px-2 -mx-2 hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                  {item.title[lang]}
                </h2>
                <span className="text-xs text-[#6B6862] dark:text-[#9B968E] shrink-0">
                  {item.kind[lang]} · {item.period}
                </span>
              </div>
              <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {item.tagline[lang]}
              </p>
              <div className="mt-3 text-xs text-[#6B6862]/80 dark:text-[#9B968E]/80">
                {item.stack.join(" · ")}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageFade>
  );
}
