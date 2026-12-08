"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Maximize2, X } from "lucide-react";
import type { BilingualText } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export interface GalleryPlate {
  src: string;
  caption_en: string;
  caption_zh: string;
}

export interface CaseMethodologyStep {
  title: BilingualText;
  detail: BilingualText;
}

export interface CaseMarginNote {
  label: BilingualText;
  text: BilingualText;
}

export interface CaseNarrative {
  context: BilingualText;
  methodology: BilingualText;
  findings: BilingualText;
  reflection: BilingualText;
}

export interface CasePullQuote {
  text: BilingualText;
  attribution?: BilingualText;
}

export interface ExternalRefLink {
  label: BilingualText;
  url: string;
}

export function CaseMetadataBar({
  role,
  period,
  location,
  methods,
  externalLinks,
  pdfUrl,
}: {
  role: BilingualText;
  period: string;
  location: BilingualText;
  methods: { en: string[]; zh: string[] };
  externalLinks?: ExternalRefLink[];
  pdfUrl?: string;
}) {
  const { lang } = useLanguage();
  const hasLinks =
    Boolean(pdfUrl?.trim()) || Boolean(externalLinks && externalLinks.length > 0);

  return (
    <div className="mb-12 border-y border-[var(--hairline)]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
        <div className="py-4 sm:pr-5">
          <div className="text-[11px] text-[#6B6862] dark:text-[#9B968E] mb-1">
            {lang === "en" ? "Role" : "担任角色"}
          </div>
          <div className="text-xs sm:text-[13.5px] leading-snug text-[#161615] dark:text-[#EFECE6]">
            {role[lang]}
          </div>
        </div>

        <div className="py-4 sm:px-5">
          <div className="text-[11px] text-[#6B6862] dark:text-[#9B968E] mb-1">
            {lang === "en" ? "Period" : "时间跨度"}
          </div>
          <div className="text-xs sm:text-[13.5px] leading-snug text-[#161615] dark:text-[#EFECE6]">
            {period}
          </div>
        </div>

        <div className="py-4 sm:px-5">
          <div className="text-[11px] text-[#6B6862] dark:text-[#9B968E] mb-1">
            {lang === "en" ? "Region" : "地理范围"}
          </div>
          <div className="text-xs sm:text-[13.5px] leading-snug text-[#161615] dark:text-[#EFECE6]">
            {location[lang]}
          </div>
        </div>

        <div className="py-4 sm:pl-5">
          <div className="text-[11px] text-[#6B6862] dark:text-[#9B968E] mb-1">
            {lang === "en" ? "Methods & Tools" : "方法与工具"}
          </div>
          <div className="text-xs sm:text-[13.5px] leading-snug text-[#161615] dark:text-[#EFECE6]">
            {methods[lang].join(" · ")}
          </div>
        </div>
      </div>

      {hasLinks && (
        <div className="border-t border-[var(--hairline)] py-3 flex flex-wrap items-center gap-5 text-xs">
          {pdfUrl?.trim() && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#7C2D36] dark:text-[#C05A66] hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>
                {lang === "en" ? "Full Brief / Manuscript (PDF)" : "下载完整文稿 (PDF)"}
              </span>
            </a>
          )}
          {externalLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
            >
              <span>{link.label[lang]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6B6862]" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function CaseGallery({ images }: { images?: GalleryPlate[] }) {
  const { lang } = useLanguage();
  const [activePlate, setActivePlate] = useState<GalleryPlate | null>(null);

  useEffect(() => {
    if (!activePlate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePlate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePlate]);

  if (!images || images.length === 0) return null;

  return (
    <section className="my-12 pt-10 border-t border-[var(--hairline)]">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
          {lang === "en"
            ? "Primary Plates & Visual Artifacts"
            : "原始图版与视觉档案"}
        </h3>
        <span className="text-xs text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en" ? "Click any plate to enlarge" : "点击任意图版可放大检视"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {images.map((plate, idx) => {
          const spanFull = images.length % 2 === 1 && idx === 0;
          const caption = lang === "zh" ? plate.caption_zh : plate.caption_en;
          const hasSrc = Boolean(plate.src?.trim());

          return (
            <figure
              key={`${idx}-${plate.src}`}
              className={`flex flex-col border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60 ${
                spanFull ? "md:col-span-2" : ""
              }`}
            >
              {hasSrc ? (
                <button
                  type="button"
                  onClick={() => setActivePlate(plate)}
                  aria-label={caption}
                  className="group relative w-full overflow-hidden bg-[#F5F3EE] dark:bg-[#111110] p-3 sm:p-5 text-left cursor-zoom-in focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={plate.src}
                    alt={caption}
                    className="w-full h-auto max-h-[520px] object-contain mx-auto transition-transform duration-500 ease-out group-hover:scale-[1.012]"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 border border-[var(--hairline)] bg-[#F5F3EE]/92 dark:bg-[#161615]/92 px-2.5 py-1 text-[11px] text-[#161615] dark:text-[#EFECE6]">
                    <Maximize2 className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66]" />
                    <span>{lang === "en" ? "Zoom" : "放大"}</span>
                  </span>
                </button>
              ) : (
                <div className="flex min-h-[220px] items-center justify-center bg-[#F5F3EE] dark:bg-[#111110] px-6 py-12 text-center">
                  <div className="max-w-sm space-y-1.5">
                    <div className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                      Fig. {idx + 1} ·{" "}
                      {lang === "en" ? "Visual plate slot" : "待补充图版槽位"}
                    </div>
                    <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                      {caption}
                    </p>
                  </div>
                </div>
              )}

              <figcaption className="border-t border-[var(--hairline)] px-4 py-3.5 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                <span className="font-mono text-[#7C2D36] dark:text-[#C05A66] mr-2">
                  Fig. {idx + 1}.
                </span>
                <span>{caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {activePlate && activePlate.src?.trim() && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePlate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/85 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col border border-white/15 bg-[#F5F3EE] dark:bg-[#161615] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] px-5 py-3">
              <span className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en" ? "Archival Plate" : "原始档案大图"}
              </span>
              <button
                type="button"
                onClick={() => setActivePlate(null)}
                aria-label={lang === "en" ? "Close lightbox" : "关闭大图"}
                className="inline-flex items-center gap-1.5 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>{lang === "en" ? "Close" : "关闭"}</span>
              </button>
            </div>
            <div className="overflow-auto p-4 sm:p-6 bg-[#ECE8E0]/40 dark:bg-[#111110] flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePlate.src}
                alt={
                  lang === "zh"
                    ? activePlate.caption_zh
                    : activePlate.caption_en
                }
                className="max-w-full max-h-[72vh] w-auto h-auto object-contain"
              />
            </div>
            <div className="border-t border-[var(--hairline)] px-5 py-3 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
              {lang === "zh" ? activePlate.caption_zh : activePlate.caption_en}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function CaseLongFormBody({
  narrative,
  methodologySteps,
  keyFindings,
  findingsHeading,
  pullQuote,
  marginNotes,
  galleryImages,
  empiricalSlot,
}: {
  narrative: CaseNarrative;
  methodologySteps?: CaseMethodologyStep[];
  keyFindings?: { en: string[]; zh: string[] };
  findingsHeading?: BilingualText;
  pullQuote?: CasePullQuote;
  marginNotes?: CaseMarginNote[];
  galleryImages?: GalleryPlate[];
  empiricalSlot?: React.ReactNode;
}) {
  const { lang } = useLanguage();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Main Long-Form Editorial Column (~68ch) */}
      <div className="lg:col-span-8 min-w-0">
        <div className="max-w-[68ch] space-y-12">
          {/* 01. The Question / Context */}
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en" ? "01. The Question & Context" : "01. 问题缘起与背景"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {narrative.context[lang]}
            </p>
          </section>

          {/* 02. Fieldwork & Methodology */}
          <section className="space-y-5 pt-8 border-t border-[var(--hairline)]">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "02. Fieldwork & Methodology"
                : "02. 田野过程与研究方法"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {narrative.methodology[lang]}
            </p>

            {methodologySteps && methodologySteps.length > 0 && (
              <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] pt-1">
                {methodologySteps.map((step, i) => (
                  <div key={i} className="py-4">
                    <div className="text-sm font-medium text-[#161615] dark:text-[#EFECE6] mb-1">
                      {step.title[lang]}
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                      {step.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 03. Key Findings / What Actually Happened */}
          <section className="space-y-5 pt-8 border-t border-[var(--hairline)]">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {findingsHeading
                ? `03. ${findingsHeading[lang]}`
                : lang === "en"
                  ? "03. Key Findings & What Actually Happened"
                  : "03. 实证发现与一线实况"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {narrative.findings[lang]}
            </p>

            {pullQuote && (
              <blockquote className="my-7 border-l border-[#7C2D36] dark:border-[#C05A66] pl-5 py-1">
                <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#161615] dark:text-[#EFECE6]">
                  “{pullQuote.text[lang]}”
                </p>
                {pullQuote.attribution && (
                  <footer className="mt-2 text-xs text-[#6B6862] dark:text-[#9B968E]">
                    — {pullQuote.attribution[lang]}
                  </footer>
                )}
              </blockquote>
            )}

            {keyFindings && keyFindings[lang].length > 0 && (
              <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                {keyFindings[lang].map((finding, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 text-[14.5px] leading-[1.7] text-[#161615]/85 dark:text-[#EFECE6]/85"
                  >
                    {finding}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Optional full-width empirical tables, bars, StoryMap plates inside reading column */}
        {empiricalSlot && <div className="mt-10">{empiricalSlot}</div>}

        <CaseGallery images={galleryImages} />

        {/* 04. Reflection */}
        <section className="max-w-[68ch] space-y-3 pt-10 mt-10 border-t border-[var(--hairline)]">
          <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "04. Reflection" : "04. 复盘与余思"}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
            {narrative.reflection[lang]}
          </p>
        </section>
      </div>

      {/* Right Side-Margin Notes Column */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-6">
        <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
          {lang === "en" ? "Margin Notes" : "页边注记"}
        </div>
        {marginNotes && marginNotes.length > 0 ? (
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {marginNotes.map((note, idx) => (
              <div key={idx} className="py-4 space-y-1">
                <div className="text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                  {note.label[lang]}
                </div>
                <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {note.text[lang]}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Primary records verified against source documents."
              : "文中全部实证数据均与一手档案或现场访谈记录核对。"}
          </p>
        )}
      </aside>
    </div>
  );
}
