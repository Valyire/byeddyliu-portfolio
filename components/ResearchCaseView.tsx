"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Compass, ExternalLink } from "lucide-react";
import { COW_ARCGIS_URL, siteConfig, type BilingualText } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";
import {
  CaseLongFormBody,
  CaseMetadataBar,
  type CaseMarginNote,
  type CaseMethodologyStep,
  type CaseNarrative,
  type CasePullQuote,
  type ExternalRefLink,
  type GalleryPlate,
} from "./EditorialCasePrimitives";

export interface ResearchCaseItem {
  slug: string;
  institution: BilingualText;
  role: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  coverImage: string;
  period: string;
  location: BilingualText;
  methods: { en: string[]; zh: string[] };
  methodology: {
    summary: BilingualText;
    stats: Array<{ value: string; label: BilingualText }>;
  };
  narrative: CaseNarrative;
  methodologySteps?: CaseMethodologyStep[];
  keyFindings?: { en: string[]; zh: string[] };
  pullQuote?: CasePullQuote;
  marginNotes?: CaseMarginNote[];
  galleryImages?: GalleryPlate[];
  externalLinks?: ExternalRefLink[];
  pdfUrl?: string;
  arcgisChapters?: Array<{
    code: string;
    title: BilingualText;
    description: BilingualText;
    layers: string[];
  }>;
  policyBrief?: {
    badge: BilingualText;
    title: BilingualText;
    audience: BilingualText;
    findings: { en: string[]; zh: string[] };
  };
  policyMemo?: {
    to: BilingualText;
    from: BilingualText;
    date: string;
    criteria: Array<{ name: BilingualText; detail: BilingualText }>;
  };
  attribution?: {
    title: BilingualText;
    points: Array<{ label: BilingualText; text: BilingualText }>;
  };
  distributionBars?: {
    title: BilingualText;
    items: Array<{
      label: BilingualText;
      value: number;
      note: BilingualText;
    }>;
  };
  tables?: Array<{
    title: BilingualText;
    headers: { en: string[]; zh: string[] };
    rows: { en: string[][]; zh: string[][] };
  }>;
  references?: string[];
}

export function ResearchCaseView({ item }: { item: ResearchCaseItem }) {
  const { lang } = useLanguage();
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [showChapterNotes, setShowChapterNotes] = useState(false);

  const storyMapUrl = COW_ARCGIS_URL || siteConfig.arcgisEmbedUrl;
  const hasEmbedUrl = Boolean(storyMapUrl?.trim());
  const chapters = item.arcgisChapters ?? [];
  const activeChapter = chapters[activeChapterIdx] || chapters[0];

  const empiricalContent = (
    <div className="space-y-12">
      {/* Editorial Percentage Distribution Bars (Fast Fashion Framing) */}
      {item.distributionBars && (
        <section className="border-y border-[var(--hairline)] py-8">
          <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] mb-6">
            {item.distributionBars.title[lang]}
          </h3>
          <div className="space-y-5">
            {item.distributionBars.items.map((bar, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-sm font-medium text-[#161615] dark:text-[#EFECE6]">
                      {bar.label[lang]}
                    </span>
                    <span className="ml-3 text-xs text-[#6B6862] dark:text-[#9B968E]">
                      {bar.note[lang]}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66] shrink-0">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-1 w-full bg-[#ECE8E0] dark:bg-[#1A1917]">
                  <div
                    className="h-1 bg-[#7C2D36] dark:bg-[#C05A66]"
                    style={{ width: `${bar.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Structured Empirical / Policy Tables */}
      {item.tables && item.tables.length > 0 && (
        <section className="space-y-10">
          {item.tables.map((tbl, tIdx) => (
            <div key={tIdx}>
              <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] mb-4">
                {tbl.title[lang]}
              </h3>
              <div className="w-full overflow-x-auto border border-[var(--hairline)]">
                <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                  <thead className="bg-[#ECE8E0]/80 dark:bg-[#1A1917] text-[#161615] dark:text-[#EFECE6]">
                    <tr>
                      {tbl.headers[lang].map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="border-b border-[var(--hairline)] px-4 py-3 font-mono text-[11px] font-medium"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {tbl.rows[lang].map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0
                                ? "font-medium text-[#161615] dark:text-[#EFECE6]"
                                : "text-[#6B6862] dark:text-[#9B968E]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 1-Page Capitol Hill Policy Brief (Costs of War) */}
      {item.policyBrief && (
        <section className="border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917]/70 p-6 sm:p-9">
          <div className="text-[11px] text-[#7C2D36] dark:text-[#C05A66] mb-2">
            {item.policyBrief.badge[lang]}
          </div>
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-3">
            {item.policyBrief.title[lang]}
          </h3>
          <p className="text-xs text-[#6B6862] dark:text-[#9B968E] pb-5 border-b border-[var(--hairline)] mb-6">
            {lang === "en" ? "Primary audience: " : "目标读者："}
            <span className="text-[#161615] dark:text-[#EFECE6]">
              {item.policyBrief.audience[lang]}
            </span>
          </p>

          <ol className="space-y-4">
            {item.policyBrief.findings[lang].map((finding, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#161615] dark:text-[#EFECE6]"
              >
                <span className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66] mt-1 shrink-0">
                  {i + 1}.
                </span>
                <span>{finding}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Research" : "返回研究总览"}</span>
        </Link>

        <Link
          href="/research/papers"
          className="text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          {lang === "en" ? "Empirical Archive →" : "全部实证论文 →"}
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {item.institution[lang]}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {item.title[lang]}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {item.subtitle[lang]}
        </p>
      </header>

      {/* Top Plain-Text Metadata Bar */}
      <CaseMetadataBar
        role={item.role}
        period={item.period}
        location={item.location}
        methods={item.methods}
        externalLinks={item.externalLinks}
        pdfUrl={item.pdfUrl}
      />

      {/* Policy Memo Header Block (South China Sea MPA Exercise) */}
      {item.policyMemo && (
        <section className="mb-12 border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-[var(--hairline)] mb-6 text-xs">
            <div>
              <div className="text-[#7C2D36] dark:text-[#C05A66] mb-1">
                {lang === "en" ? "To" : "致"}
              </div>
              <div className="text-[#161615] dark:text-[#EFECE6]">
                {item.policyMemo.to[lang]}
              </div>
            </div>
            <div>
              <div className="text-[#7C2D36] dark:text-[#C05A66] mb-1">
                {lang === "en" ? "From" : "撰写人"}
              </div>
              <div className="text-[#161615] dark:text-[#EFECE6]">
                {item.policyMemo.from[lang]}
              </div>
            </div>
            <div>
              <div className="text-[#7C2D36] dark:text-[#C05A66] mb-1">
                {lang === "en" ? "Date" : "日期"}
              </div>
              <div className="font-mono text-[#161615] dark:text-[#EFECE6]">
                {item.policyMemo.date}
              </div>
            </div>
          </div>

          <div className="text-xs text-[#6B6862] dark:text-[#9B968E] mb-4">
            {lang === "en" ? "Evaluation Criteria" : "政策评估准则"}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {item.policyMemo.criteria.map((c, idx) => (
              <div key={idx}>
                <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] mb-1">
                  {c.name[lang]}
                </div>
                <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {c.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Attribution & Scope Callout (Costs of War) */}
      {item.attribution && (
        <section className="mb-12 border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917] p-6 sm:p-8">
          <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] mb-4">
            {item.attribution.title[lang]}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {item.attribution.points.map((pt, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                  {pt.label[lang]}
                </div>
                <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {pt.text[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Wide Cover Visual (only if dedicated image exists) or Interactive StoryMap Architecture */}
      {chapters.length === 0 ? (
        item.coverImage?.trim() ? (
          <ParallaxPhotoBand src={item.coverImage} alt={item.title[lang]} />
        ) : null
      ) : (
        activeChapter && (
          <section className="mb-14">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
              <h2 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Three-Part Esri ArcGIS StoryMap Architecture"
                  : "三部曲交互式 Esri ArcGIS StoryMap 架构"}
              </h2>
              {hasEmbedUrl && (
                <button
                  type="button"
                  onClick={() => setShowChapterNotes((prev) => !prev)}
                  className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline cursor-pointer"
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
                    src={storyMapUrl}
                    title={item.title[lang]}
                    className="h-full w-full border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="flex justify-end">
                  <a
                    href={storyMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#7C2D36] dark:text-[#C05A66] hover:underline"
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
              <div className="border border-[var(--hairline)] bg-[#161615] text-[#EFECE6] p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 text-xs text-[#EFECE6]/75">
                    <Compass className="h-4 w-4 text-[#C05A66]" />
                    <span>Esri ArcGIS StoryMaps · 3-Part Architecture</span>
                  </span>
                  <span className="text-xs text-[#EFECE6]/55">
                    {lang === "en"
                      ? "Set ARCGIS_EMBED_URL in config/site.ts to enable live iframe"
                      : "在 config/site.ts 填入 ARCGIS_EMBED_URL 即可启用实时嵌入"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 mb-6">
                  {chapters.map((ch, idx) => {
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
                        <div className="text-sm font-medium">
                          {ch.title[lang]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-white/15 pt-5">
                  <h3 className="font-editorial text-2xl text-white mb-2">
                    {activeChapter.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#EFECE6]/80 max-w-3xl mb-4">
                    {activeChapter.description[lang]}
                  </p>
                  <div className="font-mono text-[11px] text-[#EFECE6]/60">
                    {lang === "en" ? "Layers: " : "数据图层："}
                    {activeChapter.layers.join(" · ")}
                  </div>
                </div>
              </div>
            )}
          </section>
        )
      )}

      {/* Key Numbers Summary Strip */}
      <section className="mb-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
          {item.methodology.stats.map((stat, i) => (
            <div key={i} className="py-5 px-4 first:pl-0">
              <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Structured Long-Form Editorial Case Body */}
      <CaseLongFormBody
        narrative={item.narrative}
        methodologySteps={item.methodologySteps}
        keyFindings={item.keyFindings}
        findingsHeading={
          item.slug === "south-china-sea"
            ? {
                en: "Recommendation & Expected Outcomes",
                zh: "政策建议与预期效果",
              }
            : undefined
        }
        pullQuote={item.pullQuote}
        marginNotes={item.marginNotes}
        galleryImages={item.galleryImages}
        empiricalSlot={empiricalContent}
      />

      {/* Academic References */}
      {item.references && item.references.length > 0 && (
        <section className="mt-16 pt-8 border-t border-[var(--hairline)] max-w-4xl">
          <h3 className="text-xs font-medium text-[#6B6862] dark:text-[#9B968E] mb-4">
            {lang === "en" ? "Selected References" : "参考文献"}
          </h3>
          <ul className="space-y-2 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {item.references.map((ref, i) => (
              <li key={i} className="pl-4 -indent-4">
                {ref}
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageFade>
  );
}
