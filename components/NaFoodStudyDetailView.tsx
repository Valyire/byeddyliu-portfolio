"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import fieldworkData from "@/data/fieldwork.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";
import { CaseMetadataBar } from "./EditorialCasePrimitives";
import { PreparedMealSurveyChart } from "./PreparedMealSurveyChart";

export function NaFoodStudyDetailView() {
  const { lang } = useLanguage();
  const { studyB } = fieldworkData;

  const meta = {
    role: {
      en: "Independent Research & Strategy Consultant",
      zh: "独立研究与策略顾问",
    },
    period: "Jun 2025 – Apr 2026",
    location: {
      en: "San Francisco Bay Area & North America",
      zh: "旧金山湾区与北美市场",
    },
    methods: {
      en: [
        "2-Week 4-Brand Audit (20 Meals)",
        "April 2026 Survey (n=26)",
        "Bay Area Dining Floor Audits",
        "FDA & Cold-Chain Modeling",
      ],
      zh: [
        "4 品牌两周 20 餐实测",
        "2026 年 4 月一手问卷 (n=26)",
        "湾区金三角门店观测",
        "FDA 合规与冷链建模",
      ],
    },
  };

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
          {lang === "en"
            ? "Consumer Fieldwork · Prepared Meals & Commercial Dining Supply Chain"
            : "消费零售与供应链田野 · 北美预制餐实测及湾区餐饮结构"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "The Frozen Rice Problem: Prepared Meals & Bay Area Dining Supply Chains"
            : "冷冻米饭的物理难题：北美预制餐实测（n = 26）与湾区商业餐饮供应链"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {studyB.context[lang]}
        </p>
      </header>

      <CaseMetadataBar
        role={meta.role}
        period={meta.period}
        location={meta.location}
        methods={meta.methods}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8 min-w-0">
          {/* Quantitative Survey Visual */}
          <div className="max-w-[68ch]">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-2">
              {lang === "en"
                ? "01. April 2026 Primary Consumer Survey (n = 26)"
                : "01. 2026 年 4 月一手消费者问卷证据（n = 26）"}
            </h2>
            <p className="text-xs text-[#6B6862] dark:text-[#9B968E] mb-4">
              {studyB.scope[lang]}
            </p>
          </div>

          <PreparedMealSurveyChart />

          {/* 4-Brand Benchmark Plate */}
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

          {/* Three Structural Frictions Table */}
          <div className="my-10">
            <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6] mb-4">
              {lang === "en"
                ? "02. Three Structural Frictions Across Four NA Incumbents"
                : "02. 四家头部品牌实测的三重结构性摩擦"}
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
                    {row.reality[lang]}
                  </div>
                  <div className="md:col-span-4 text-[14.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                    {row.opportunity[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bay Area Commercial Dining "Golden Triangle" */}
          {studyB.bayAreaDining && (
            <section className="my-10 border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917]/60 p-6 sm:p-8 space-y-6">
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
                  <div
                    key={resp.index}
                    className="py-5 first:pt-0 last:pb-0 space-y-1.5"
                  >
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
            </section>
          )}

          <div className="max-w-[68ch]">
            <blockquote className="my-8 border-l border-[#7C2D36] dark:border-[#C05A66] pl-5 py-1">
              <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#161615] dark:text-[#EFECE6]">
                “{studyB.pullQuote.text[lang]}”
              </p>
            </blockquote>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-4">
          <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Study Notes" : "页边注记"}
          </div>
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {studyB.marginNotes
              .filter((m) => m.label.en !== "Companion Note")
              .map((note, idx) => (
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
    </PageFade>
  );
}
