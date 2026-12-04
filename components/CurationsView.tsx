"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import curationsData from "@/data/curations.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function CurationsView() {
  const { lang } = useLanguage();
  const { overview, shelves } = curationsData;

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Notes" : "返回随笔总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {overview.eyebrow[lang]}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
          {overview.title[lang]}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
          {overview.subtitle[lang]}
        </p>
      </header>

      <div className="space-y-20">
        {shelves.map((shelf) => (
          <section
            key={shelf.id}
            className="pt-10 border-t border-[var(--hairline)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {shelf.index} /
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mt-1">
                  {shelf.title[lang]}
                </h2>
              </div>
              <p className="lg:col-span-8 text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {shelf.intro[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
              {shelf.items.map((entry, idx) => (
                <div key={idx} className="py-7 md:px-6 first:pl-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] mb-2">
                    {entry.tag[lang]}
                  </div>
                  <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] leading-snug mb-2">
                    {entry.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                    {entry.note[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageFade>
  );
}
