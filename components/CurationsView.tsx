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
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Notes" : "返回随笔总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-14">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {overview.eyebrow[lang]}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {overview.title[lang]}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {overview.subtitle[lang]}
        </p>
      </header>

      <div className="space-y-16">
        {shelves.map((shelf) => (
          <section
            key={shelf.id}
            className="pt-10 border-t border-[var(--hairline)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-24">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
                {shelf.title[lang]}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {shelf.intro[lang]}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {shelf.items.map((entry, idx) => (
                <div key={idx} className="py-6 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
                      {entry.title[lang]}
                    </h3>
                    <span className="text-xs text-[#7C2D36] dark:text-[#C05A66] shrink-0">
                      {entry.tag[lang]}
                    </span>
                  </div>
                  <p className="max-w-[65ch] text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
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
