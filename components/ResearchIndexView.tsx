"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import researchData from "@/data/research.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";

export function ResearchIndexView() {
  const { lang } = useLanguage();
  const { overview, caseStudies, papers } = researchData;
  const featuredCase = caseStudies[0];

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      {/* Masthead */}
      <div className="max-w-3xl pb-12 border-b border-[var(--hairline)]">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {overview.eyebrow[lang]}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
          {overview.title[lang]}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
          {overview.subtitle[lang]}
        </p>
      </div>

      <ParallaxPhotoBand
        src={overview.coverImage}
        alt={overview.title[lang]}
        caption={
          lang === "en"
            ? "Archive & spatial inquiry across Brown University Watson Institute and California watershed governance."
            : "横跨布朗大学沃森研究所与加州流域治理的档案与空间实证研究。"
        }
      />

      {/* Featured Case Study: Costs of War */}
      {featuredCase && (
        <section className="py-12 border-b border-[var(--hairline)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <Link
                href={`/research/${featuredCase.slug}`}
                className="group block aspect-[16/10] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredCase.coverImage}
                  alt={featuredCase.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7C2D36] dark:text-[#C05A66]">
                {featuredCase.institution[lang]}
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6]">
                {featuredCase.title[lang]}
              </h2>
              <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {featuredCase.subtitle[lang]}
              </p>
              <div className="pt-2">
                <Link
                  href={`/research/${featuredCase.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#161615] dark:border-[#EFECE6] px-5 py-2.5 text-xs font-medium hover:bg-[#161615] hover:text-[#F5F3EE] dark:hover:bg-[#EFECE6] dark:hover:text-[#111110] transition-colors"
                >
                  <span>
                    {lang === "en"
                      ? "Inspect Spatial Case Study"
                      : "进入空间研究专页"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Selected Monographs & Papers */}
      <section className="py-20 border-b border-[var(--hairline)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-2">
              {lang === "en" ? "EMPIRICAL ARCHIVE" : "实证研究档案"}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "Monographs, Policy Memos & Papers"
                : "实证专论、政策备忘录与会议研究"}
            </h2>
          </div>
          <Link
            href="/research/papers"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] hover:underline"
          >
            <span>
              {lang === "en" ? "View Full Archive" : "浏览全部论文档案"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {papers.map((paper, idx) => (
            <Link
              key={paper.id}
              href={paper.slug ? `/research/${paper.slug}` : "/research/papers"}
              className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:bg-[#ECE8E0]/40 dark:hover:bg-[#1A1917]/40 transition-colors px-2"
            >
              <div className="md:col-span-4 font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                0{idx + 1} · {paper.year} · {paper.venue[lang]}
              </div>
              <div className="md:col-span-7 font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                {paper.title[lang]}
              </div>
              <div className="md:col-span-1 flex md:justify-end">
                <ArrowRight className="h-4 w-4 text-[#6B6862] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Research Agenda Anchor */}
      <section id="agenda" className="scroll-mt-24 pt-20">
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-2">
            {overview.agenda.eyebrow[lang]}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-4">
            {overview.agenda.title[lang]}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {overview.agenda.intro[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
          {overview.agenda.pillars.map((pillar) => (
            <div key={pillar.index} className="py-8 md:px-8 first:pl-0 last:pr-0">
              <div className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
                {pillar.index}
              </div>
              <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] mb-2.5">
                {pillar.title[lang]}
              </h3>
              <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {pillar.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageFade>
  );
}
