"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import fieldworkData from "@/data/fieldwork.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";
import { CaseMetadataBar } from "./EditorialCasePrimitives";
import { AiBubbleMatrix } from "./AiBubbleMatrix";
import { PreparedMealSurveyChart } from "./PreparedMealSurveyChart";

export function FieldworkDetailView() {
  const { lang } = useLanguage();
  const { studyA, studyB } = fieldworkData;

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/ventures"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Ventures" : "返回商业实践总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {fieldworkData.category[lang]}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {fieldworkData.title[lang]}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {fieldworkData.subtitle[lang]}
        </p>
      </header>

      <CaseMetadataBar
        role={fieldworkData.role}
        period={fieldworkData.period}
        location={fieldworkData.location}
        methods={fieldworkData.methods}
      />

      {fieldworkData.coverImage?.trim() && (
        <ParallaxPhotoBand
          src={fieldworkData.coverImage}
          alt={fieldworkData.title[lang]}
          aspectClassName="aspect-[4/3]"
          imgClassName="saturate-[0.88] contrast-[0.98]"
          caption={
            lang === "en"
              ? "Northern California Pacific coast, photographed during regional fieldwork."
              : "北加州太平洋沿岸，区域田野调查期间拍摄。"
          }
        />
      )}

      {/* FIELD STUDY A: Bay Area AI Startup Ecosystem */}
      <section className="pt-4 pb-16 border-b border-[var(--hairline)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8 min-w-0">
            <div className="max-w-[68ch]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {studyA.label[lang]}
                </span>
                <span className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                  {studyA.scope[lang]}
                </span>
              </div>

              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-5">
                {studyA.title[lang]}
              </h2>

              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {studyA.context[lang]}
              </p>

              {/* Methodology & Evidence Tiering Box */}
              {studyA.methodologyTiering && (
                <div className="my-8 border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917]/60 p-5 sm:p-6 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
                    {studyA.methodologyTiering.title[lang]}
                  </div>
                  <div className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
                    {studyA.methodologyTiering.points.map((pt, idx) => (
                      <div key={idx} className="py-3.5 last:pb-0 space-y-1">
                        <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
                          {pt.label[lang]}
                        </div>
                        <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                          {pt.text[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bespoke Visual 1: 41-Unit Cash Flow Dot Matrix */}
              <AiBubbleMatrix
                title={studyA.matrix.title}
                total={studyA.matrix.total}
                sustainableCount={studyA.matrix.sustainableCount}
                vcDrivenCount={studyA.matrix.vcDrivenCount}
                sustainableLabel={studyA.matrix.sustainableLabel}
                sustainableCaption={studyA.matrix.sustainableCaption}
                vcLabel={studyA.matrix.vcLabel}
                vcCaption={studyA.matrix.vcCaption}
              />

              {studyA.chartImage && (
                <figure className="my-10 border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={studyA.chartImage}
                    alt={studyA.chartCaption[lang]}
                    className="w-full h-auto block"
                  />
                  <figcaption className="border-t border-[var(--hairline)] px-4 py-3 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                    {studyA.chartCaption[lang]}
                  </figcaption>
                </figure>
              )}

              <div className="space-y-6">
                {studyA.findings.map((finding, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="font-editorial text-xl text-[#161615] dark:text-[#EFECE6]">
                      0{idx + 1}. {finding.title[lang]}
                    </h3>
                    <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                      {finding.body[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <blockquote className="my-8 border-l border-[#7C2D36] dark:border-[#C05A66] pl-5 py-1">
                <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#161615] dark:text-[#EFECE6]">
                  “{studyA.pullQuote.text[lang]}”
                </p>
              </blockquote>

              <div className="pt-2">
                <Link
                  href={studyA.essayHref}
                  className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline underline-offset-4 hover:opacity-80"
                >
                  {studyA.essayLabel[lang]}
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-4">
            <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
              {lang === "en" ? "Study A · Margin Notes" : "专题 A · 页边注记"}
            </div>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {studyA.marginNotes.map((note, idx) => (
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
          </aside>
        </div>
      </section>

      {/* FIELD STUDY B: North America Prepared Meals & Packaged-Food GTM */}
      <section className="pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8 min-w-0">
            <div className="max-w-[68ch]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {studyB.label[lang]}
                </span>
                <span className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                  {studyB.scope[lang]}
                </span>
              </div>

              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-5">
                {studyB.title[lang]}
              </h2>

              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {studyB.context[lang]}
              </p>
            </div>

            {/* Bespoke Visual 2: April 2026 Primary Survey (n = 26) */}
            <PreparedMealSurveyChart />

            {studyB.chartImage && (
              <figure className="my-10 border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={studyB.chartImage}
                  alt={studyB.chartCaption[lang]}
                  className="w-full h-auto block"
                />
                <figcaption className="border-t border-[var(--hairline)] px-4 py-3 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {studyB.chartCaption[lang]}
                </figcaption>
              </figure>
            )}

            {/* Granular Survey Nuances */}
            {studyB.surveyNuances && (
              <div className="my-10 border-y border-[var(--hairline)] py-6 space-y-5">
                <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
                  {studyB.surveyNuances.title[lang]}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {studyB.surveyNuances.items.map((item, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="text-[11px] font-mono text-[#7C2D36] dark:text-[#C05A66]">
                        {item.label[lang]}
                      </div>
                      <p className="text-[13.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                        {item.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bespoke Visual 2: Three Structural Frictions Editorial Table */}
            <div className="my-10">
              <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6] mb-4">
                {lang === "en"
                  ? "Three Structural Frictions Across NA Meal-Prep"
                  : "北美预制餐市场的三重结构性摩擦"}
              </h3>

              <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                <div className="hidden md:grid md:grid-cols-12 gap-6 py-3 text-[11px] font-mono text-[#6B6862] dark:text-[#9B968E]">
                  <div className="md:col-span-3">
                    {lang === "en" ? "Friction Axis" : "摩擦维度"}
                  </div>
                  <div className="md:col-span-5">
                    {lang === "en"
                      ? "Current NA Incumbent Reality"
                      : "北美头部现有产品现状"}
                  </div>
                  <div className="md:col-span-4">
                    {lang === "en"
                      ? "Structural Gap / Opportunity"
                      : "结构性缺口与改进空间"}
                  </div>
                </div>

                {studyB.frictions.map((row, idx) => (
                  <div
                    key={idx}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                  >
                    <div className="md:col-span-3 text-sm font-medium text-[#7C2D36] dark:text-[#C05A66]">
                      {row.dimension[lang]}
                    </div>
                    <div className="md:col-span-5 text-[14.5px] leading-[1.7] text-[#161615]/85 dark:text-[#EFECE6]/85">
                      <span className="md:hidden block text-[11px] font-mono text-[#6B6862] mb-1">
                        {lang === "en"
                          ? "Current NA Incumbent Reality"
                          : "北美现有产品现状"}
                      </span>
                      {row.reality[lang]}
                    </div>
                    <div className="md:col-span-4 text-[14.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                      <span className="md:hidden block text-[11px] font-mono text-[#6B6862] mb-1">
                        {lang === "en"
                          ? "Structural Gap / Opportunity"
                          : "结构性缺口与改进空间"}
                      </span>
                      {row.opportunity[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bay Area Commercial Dining & Operational Responses */}
            {studyB.bayAreaDining && (
              <div className="my-10 border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917]/60 p-6 sm:p-8 space-y-6">
                <div className="space-y-2.5 border-b border-[var(--hairline)] pb-5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
                    {studyB.bayAreaDining.label[lang]}
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
                    {studyB.bayAreaDining.title[lang]}
                  </h3>
                  <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                    {studyB.bayAreaDining.intro[lang]}
                  </p>
                </div>

                <div className="divide-y divide-[var(--hairline)]">
                  {studyB.bayAreaDining.responses.map((resp) => (
                    <div key={resp.index} className="py-5 first:pt-0 last:pb-0 space-y-1.5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                          {resp.index}
                        </span>
                        <h4 className="font-editorial text-lg text-[#161615] dark:text-[#EFECE6]">
                          {resp.title[lang]}
                        </h4>
                      </div>
                      <p className="text-[14px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                        {resp.body[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="max-w-[68ch]">
              <blockquote className="my-8 border-l border-[#7C2D36] dark:border-[#C05A66] pl-5 py-1">
                <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#161615] dark:text-[#EFECE6]">
                  “{studyB.pullQuote.text[lang]}”
                </p>
              </blockquote>

              <div className="pt-2">
                <Link
                  href={studyB.essayHref}
                  className="text-xs text-[#7C2D36] dark:text-[#C05A66] underline underline-offset-4 hover:opacity-80"
                >
                  {studyB.essayLabel[lang]}
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-4">
            <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
              {lang === "en" ? "Study B · Margin Notes" : "专题 B · 页边注记"}
            </div>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {studyB.marginNotes.map((note, idx) => (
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
          </aside>
        </div>
      </section>
    </PageFade>
  );
}
