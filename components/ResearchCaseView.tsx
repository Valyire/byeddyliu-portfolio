"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Compass,
  ExternalLink,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { siteConfig, type BilingualText } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";

export interface ResearchCaseItem {
  slug: string;
  institution: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  coverImage: string;
  period: string;
  location: BilingualText;
  methodology: {
    summary: BilingualText;
    stats: Array<{ value: string; label: BilingualText }>;
  };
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
  sections?: Array<{
    heading: BilingualText;
    body: BilingualText;
  }>;
  exhibits?: Array<{
    src: string;
    label: BilingualText;
    caption: BilingualText;
  }>;
  references?: string[];
}

export function ResearchCaseView({ item }: { item: ResearchCaseItem }) {
  const { lang } = useLanguage();
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [showChapterNotes, setShowChapterNotes] = useState(false);
  const [activeExhibit, setActiveExhibit] = useState<
    NonNullable<ResearchCaseItem["exhibits"]>[number] | null
  >(null);

  useEffect(() => {
    if (!activeExhibit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveExhibit(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeExhibit]);

  const hasEmbedUrl = Boolean(siteConfig.arcgisEmbedUrl?.trim());
  const chapters = item.arcgisChapters ?? [];
  const activeChapter = chapters[activeChapterIdx] || chapters[0];

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Research" : "返回研究总览"}</span>
        </Link>

        <Link
          href="/research/papers"
          className="font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          {lang === "en" ? "Empirical Archive →" : "全部实证论文 →"}
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-4xl mb-12">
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

      {/* Policy Memo Header Block (South China Sea UN Memo) */}
      {item.policyMemo && (
        <section className="mb-14 border border-[var(--hairline)] bg-[#ECE8E0]/60 dark:bg-[#1A1917] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-[var(--hairline)] mb-6 text-xs">
            <div>
              <div className="font-mono uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] mb-1">
                {lang === "en" ? "To" : "致"}
              </div>
              <div className="text-[#161615] dark:text-[#EFECE6]">
                {item.policyMemo.to[lang]}
              </div>
            </div>
            <div>
              <div className="font-mono uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] mb-1">
                {lang === "en" ? "From" : "撰写人"}
              </div>
              <div className="text-[#161615] dark:text-[#EFECE6]">
                {item.policyMemo.from[lang]}
              </div>
            </div>
            <div>
              <div className="font-mono uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] mb-1">
                {lang === "en" ? "Date" : "日期"}
              </div>
              <div className="font-mono text-[#161615] dark:text-[#EFECE6]">
                {item.policyMemo.date}
              </div>
            </div>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6862] dark:text-[#9B968E] mb-4">
            {lang === "en"
              ? "Evaluation Criteria"
              : "政策评估准则"}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {item.policyMemo.criteria.map((c, idx) => (
              <div key={idx}>
                <div className="font-mono text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] mb-1">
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

      {/* Atmospheric Cover Band (for non-ArcGIS monographs) */}
      {chapters.length === 0 && (
        <ParallaxPhotoBand src={item.coverImage} alt={item.title[lang]} />
      )}

      {/* Methodology & Key Numbers Strip */}
      <section className="mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
          {item.methodology.stats.map((stat, i) => (
            <div key={i} className="py-6 px-4 first:pl-0">
              <div className="font-editorial text-3xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] mb-1">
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

      {/* ArcGIS StoryMap Slot (Costs of War) */}
      {chapters.length > 0 && activeChapter && (
        <section className="mb-16">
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
                    <span>ESRI ARCGIS STORYMAPS · 3-PART ARCHITECTURE</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#EFECE6]/55">
                    {lang === "en"
                      ? "Set ARCGIS_EMBED_URL in config/site.ts for live embed"
                      : "在 config/site.ts 配置 ARCGIS_EMBED_URL 即可启用实时嵌入"}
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
      )}

      {/* Archival Exhibits · Primary Deliverable Plates */}
      {item.exhibits && item.exhibits.length > 0 && (
        <section className="mb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-1.5">
                {lang === "en"
                  ? "ARCHIVAL EXHIBITS · PRIMARY DELIVERABLE PLATES"
                  : "原始项目视觉档案 · 实证交付件选录"}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "StoryMap Interface & Stylized Policy Toolkits"
                  : "ArcGIS StoryMap 界面与专题政策工具包"}
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
              {lang === "en"
                ? "Click any plate to inspect"
                : "点击任意图版可放大检视"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {item.exhibits.map((ex, idx) => {
              const spanFull =
                item.exhibits &&
                item.exhibits.length % 2 === 1 &&
                idx === 0;
              return (
                <figure
                  key={ex.src}
                  className={`group flex flex-col border border-[var(--hairline)] bg-[#ECE8E0]/50 dark:bg-[#1A1917] ${
                    spanFull ? "md:col-span-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveExhibit(ex)}
                    aria-label={ex.label[lang]}
                    className="relative w-full overflow-hidden bg-[#F5F3EE] dark:bg-[#111110] p-3 sm:p-5 text-left cursor-zoom-in focus:outline-none focus-visible:ring-1 focus-visible:ring-[#7C2D36]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ex.src}
                      alt={ex.label[lang]}
                      className="w-full h-auto max-h-[540px] object-contain mx-auto transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1 border border-[var(--hairline)] bg-[#F5F3EE]/90 dark:bg-[#161615]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#161615] dark:text-[#EFECE6] opacity-85 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66]" />
                      <span>{lang === "en" ? "Zoom" : "放大"}</span>
                    </span>
                  </button>
                  <figcaption className="border-t border-[var(--hairline)] p-4 sm:p-5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66]">
                        FIG. 0{idx + 1}
                      </span>
                      <span className="font-editorial text-lg text-[#161615] dark:text-[#EFECE6]">
                        {ex.label[lang]}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                      {ex.caption[lang]}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      {/* Editorial Percentage Distribution Bars (Fast Fashion Framing) */}
      {item.distributionBars && (
        <section className="mb-16 border-y border-[var(--hairline)] py-10">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-8">
            {item.distributionBars.title[lang]}
          </h2>
          <div className="space-y-6">
            {item.distributionBars.items.map((bar, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-sm font-medium text-[#161615] dark:text-[#EFECE6]">
                      {bar.label[lang]}
                    </span>
                    <span className="ml-3 text-xs text-[#6B6862] dark:text-[#9B968E]">
                      {bar.note[lang]}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-medium text-[#7C2D36] dark:text-[#C05A66] shrink-0">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#ECE8E0] dark:bg-[#1A1917]">
                  <div
                    className="h-1.5 bg-[#7C2D36] dark:bg-[#C05A66]"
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
        <section className="mb-16 space-y-12">
          {item.tables.map((tbl, tIdx) => (
            <div key={tIdx}>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-5">
                {tbl.title[lang]}
              </h2>
              <div className="w-full overflow-x-auto border border-[var(--hairline)]">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-[#ECE8E0] dark:bg-[#1A1917] text-[#161615] dark:text-[#EFECE6]">
                    <tr>
                      {tbl.headers[lang].map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="border-b border-[var(--hairline)] px-4 py-3 font-mono text-[11px] uppercase tracking-wider font-medium"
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
                            className={`px-4 py-3.5 align-top leading-relaxed ${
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

      {/* Narrative Analytical Sections */}
      {item.sections && item.sections.length > 0 && (
        <section className="mb-16 space-y-10">
          {item.sections.map((sec, idx) => (
            <div
              key={idx}
              className="pb-8 border-b border-[var(--hairline)] last:border-b-0"
            >
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-3">
                {sec.heading[lang]}
              </h2>
              <p className="text-sm sm:text-base leading-8 text-[#161615]/85 dark:text-[#EFECE6]/85 max-w-4xl">
                {sec.body[lang]}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 1-Page Capitol Hill Policy Brief (Costs of War) */}
      {item.policyBrief && (
        <section className="mb-16 border border-[var(--hairline)] bg-[#ECE8E0]/60 dark:bg-[#1A1917] p-8 sm:p-12">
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
      )}

      {/* Academic References */}
      {item.references && item.references.length > 0 && (
        <section className="pt-10 border-t border-[var(--hairline)]">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B6862] dark:text-[#9B968E] mb-5">
            {lang === "en" ? "Selected References" : "参考文献"}
          </h3>
          <ul className="space-y-2.5 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {item.references.map((ref, i) => (
              <li key={i} className="pl-4 -indent-4">
                {ref}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Exhibit Lightbox Modal */}
      {activeExhibit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeExhibit.label[lang]}
          onClick={() => setActiveExhibit(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/85 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col border border-white/15 bg-[#F5F3EE] dark:bg-[#161615] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] px-4 sm:px-6 py-3">
              <div className="font-editorial text-lg sm:text-xl text-[#161615] dark:text-[#EFECE6] truncate">
                {activeExhibit.label[lang]}
              </div>
              <button
                type="button"
                onClick={() => setActiveExhibit(null)}
                aria-label={lang === "en" ? "Close lightbox" : "关闭大图"}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>{lang === "en" ? "Close" : "关闭"}</span>
              </button>
            </div>
            <div className="overflow-auto p-4 sm:p-6 bg-[#ECE8E0]/40 dark:bg-[#111110] flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeExhibit.src}
                alt={activeExhibit.label[lang]}
                className="max-w-full max-h-[72vh] w-auto h-auto object-contain"
              />
            </div>
            <div className="border-t border-[var(--hairline)] px-4 sm:px-6 py-3 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
              {activeExhibit.caption[lang]}
            </div>
          </div>
        </div>
      )}
    </PageFade>
  );
}
