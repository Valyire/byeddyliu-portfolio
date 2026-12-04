"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Compass, ExternalLink, Layers } from "lucide-react";
import researchData from "@/data/research.json";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

type CaseStudy = (typeof researchData.caseStudies)[number];

export function ResearchCaseView({ item }: { item: CaseStudy }) {
  const { lang } = useLanguage();
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [showChapterNotes, setShowChapterNotes] = useState(false);

  const activeChapter = item.chapters[activeChapterIdx] || item.chapters[0];
  const hasEmbedUrl = Boolean(siteConfig.arcgisEmbedUrl?.trim());

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      {/* Breadcrumb */}
      <div className="pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Research" : "返回研究总览"}</span>
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-4xl mb-14">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          <span>{item.institution[lang]}</span>
          <span>·</span>
          <span>{item.period}</span>
          <span>·</span>
          <span>{item.location[lang]}</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-5">
          {item.title[lang]}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
          {item.subtitle[lang]}
        </p>
      </header>

      {/* Methodology & Record Volume Strip */}
      <section className="mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
          {item.methodology.stats.map((stat, i) => (
            <div key={i} className="py-6 px-4 first:pl-0">
              <div className="font-editorial text-4xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] mb-1">
                {stat.value}
              </div>
              <div className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E] max-w-4xl">
          {item.methodology.summary[lang]}
        </p>
      </section>

      {/* Full-Width Live ArcGIS StoryMap Slot */}
      <section className="mb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en"
              ? "3-Part Interactive Esri ArcGIS StoryMap"
              : "三部曲交互式 Esri ArcGIS StoryMap"}
          </h2>
          {hasEmbedUrl && (
            <button
              type="button"
              onClick={() => setShowChapterNotes((prev) => !prev)}
              className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66] underline cursor-pointer"
            >
              {showChapterNotes
                ? lang === "en"
                  ? "Show Live Iframe"
                  : "显示实时地图"
                : lang === "en"
                  ? "Inspect Chapters"
                  : "查看章节说明"}
            </button>
          )}
        </div>

        {hasEmbedUrl && !showChapterNotes ? (
          <div className="space-y-3">
            <div className="aspect-[16/9] w-full overflow-hidden border border-[var(--hairline)] bg-[#161615]">
              <iframe
                src={siteConfig.arcgisEmbedUrl}
                title={item.title[lang]}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="flex justify-end">
              <a
                href={siteConfig.arcgisEmbedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7C2D36] dark:text-[#C05A66] hover:underline"
              >
                <span>
                  {lang === "en"
                    ? "Open Fullscreen StoryMap"
                    : "全屏查看 StoryMap"}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="border border-[var(--hairline)] bg-[#161615] text-[#EFECE6] p-6 sm:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 25%, #7C2D36 0%, transparent 50%)",
              }}
            />
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#EFECE6]/75">
                  <Compass className="h-4 w-4 text-[#C05A66]" />
                  <span>ESRI ARCGIS STORYMAPS · IFRAME SLOT</span>
                </span>
                <span className="font-mono text-[11px] text-[#EFECE6]/55">
                  {lang === "en"
                    ? "Set ARCGIS_EMBED_URL in config/site.ts for live embed"
                    : "在 config/site.ts 配置 ARCGIS_EMBED_URL 即可启用实时嵌入"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 mb-6">
                {item.chapters.map((ch, idx) => {
                  const active = idx === activeChapterIdx;
                  return (
                    <button
                      key={ch.code}
                      type="button"
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#EFECE6] text-[#111110]"
                          : "bg-transparent text-[#EFECE6]/75 hover:text-white"
                      }`}
                    >
                      <div className="font-mono text-[10px] opacity-75 mb-1">
                        {ch.code}
                      </div>
                      <div className="text-sm font-medium">{ch.title[lang]}</div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/15 pt-6">
                <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-2">
                  {activeChapter.title[lang]}
                </h3>
                <p className="text-sm leading-relaxed text-[#EFECE6]/80 max-w-3xl mb-5">
                  {activeChapter.description[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeChapter.layers.map((layer) => (
                    <span
                      key={layer}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] text-[#EFECE6]/85"
                    >
                      <Layers className="h-3 w-3 text-[#C05A66]" />
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 1-Page Capitol Hill Policy Brief */}
      <section className="border border-[var(--hairline)] bg-[#ECE8E0]/60 dark:bg-[#1A1917] p-8 sm:p-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {item.policyBrief.badge[lang]}
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-3">
          {item.policyBrief.title[lang]}
        </h2>
        <p className="text-xs text-[#6B6862] dark:text-[#9B968E] pb-6 border-b border-[var(--hairline)] mb-8">
          {lang === "en" ? "Primary Audience: " : "目标受众："}
          <span className="text-[#161615] dark:text-[#EFECE6]">
            {item.policyBrief.audience[lang]}
          </span>
        </p>

        <ol className="space-y-5">
          {item.policyBrief.findings[lang].map((finding, i) => (
            <li
              key={i}
              className="flex items-start gap-4 text-sm sm:text-base leading-relaxed text-[#161615] dark:text-[#EFECE6]"
            >
              <span className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66] mt-1 shrink-0">
                0{i + 1}
              </span>
              <span>{finding}</span>
            </li>
          ))}
        </ol>
      </section>
    </PageFade>
  );
}
