"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import fieldworkData from "@/data/fieldwork.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";
import { CaseMetadataBar } from "./EditorialCasePrimitives";
import { AiBubbleMatrix } from "./AiBubbleMatrix";

export function BayAreaAiDetailView() {
  const { lang } = useLanguage();
  const { studyA } = fieldworkData;

  const meta = {
    role: { en: "Independent Field Researcher", zh: "独立田野研究者" },
    period: "Jun 2025 – Feb 2026",
    location: { en: "San Francisco Bay Area", zh: "旧金山湾区" },
    methods: {
      en: [
        "41 Startups · 9 Industries",
        "5 VC Financial Audits",
        "36 Founder Interviews",
        "UC Berkeley & Stanford Checks",
      ],
      zh: [
        "41 家初创 · 9 个行业",
        "5 份 VC 财务报告核验",
        "36 家一线访谈评估",
        "Berkeley / Stanford 交叉讨论",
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
            ? "Primary Fieldwork · SF Bay Area AI Ecosystem"
            : "一线产业田野 · 旧金山湾区 AI 创业生态"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Two Out of Forty-One: Bay Area AI Startup Field Study"
            : "41 家里的 2 家：旧金山湾区 AI 创业生态八个月田野调研"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Between mid-2025 and early 2026, an eight-month field study of 41 AI startups spanning nine Bay Area industries—paired with UC Berkeley, Stanford, and venture partner discussions—found only 2 companies with positive operating cash flow at the time of observation."
            : "2025 年中至 2026 年初历时八个月追踪旧金山湾区九个行业共 41 家 AI 初创公司，并对照伯克利、斯坦福研究者与一线 VC 团队视角：仅 2 家由跨境电商切入的主体在观察期具备正向经营现金流。"}
        </p>
      </header>

      <CaseMetadataBar
        role={meta.role}
        period={meta.period}
        location={meta.location}
        methods={meta.methods}
      />

      <ParallaxPhotoBand
        src="/images/editorial/pacific-coast.jpg"
        alt={
          lang === "en"
            ? "Northern California Pacific coast, photographed during regional fieldwork."
            : "北加州太平洋沿岸，区域田野调查期间拍摄。"
        }
        aspectClassName="aspect-[16/9]"
        imgClassName="saturate-[0.88] contrast-[0.98]"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8 min-w-0">
          <div className="max-w-[68ch] space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "Eight Months Behind the Demo Room"
                : "演示厅之外的八个月"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {studyA.context[lang]}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "I did not open those interviews asking about benchmark scores or parameter counts. I asked two plainer questions: who pays out of recurring operating budgets today, and how long does this balance sheet survive if external fundraising stops tomorrow morning?"
                : "坐下来调研的时候，我刻意绕开了参数规模和跑分榜单，只核对两个最本质的财务问题：今天究竟是谁从固定经营预算里真金白银续费？如果外部融资明天上午突然暂停，公司主营业务自身的现金流还能支撑几个季度？"}
            </p>
          </div>

          {/* Transparent Methodology & Evidence Tiering Box */}
          {studyA.methodologyTiering && (
            <div className="my-10 max-w-[68ch] border border-[var(--hairline)] bg-[#ECE8E0]/45 dark:bg-[#1A1917]/60 p-6 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
                {studyA.methodologyTiering.title[lang]}
              </div>
              <div className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
                {studyA.methodologyTiering.points.map((pt, idx) => (
                  <div key={idx} className="py-4 last:pb-0 space-y-1">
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

          {/* 41-Unit Cash Flow Dot Matrix */}
          <div className="max-w-[68ch]">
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
          </div>

          {studyA.chartImage && (
            <figure className="my-10 max-w-[68ch] border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60">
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

          <div className="max-w-[68ch] space-y-8 mt-10">
            {studyA.findings.map((finding, idx) => (
              <section key={idx} className="space-y-2.5 pt-6 border-t border-[var(--hairline)] first:border-t-0 first:pt-0">
                <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                  0{idx + 1}. {finding.title[lang]}
                </h3>
                <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                  {finding.body[lang]}
                </p>
              </section>
            ))}

            <blockquote className="my-8 border-l border-[#7C2D36] dark:border-[#C05A66] pl-5 py-1">
              <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#161615] dark:text-[#EFECE6]">
                “{studyA.pullQuote.text[lang]}”
              </p>
            </blockquote>

            <section className="pt-8 border-t border-[var(--hairline)] space-y-3">
              <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "What Holds Up Once Subsidies Recede"
                  : "潮水退去之后还能留下什么"}
              </h3>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Those two positive companies never bet their existence on selling AI itself. Both already operated profitable cross-border e-commerce supply chains before generative models arrived—using AI solely to trim listing, translation, and ad-testing friction. When evaluating new AI teams, the simplest litmus test remains: strip 'AI' and 'agent' from the one-line summary, and verify whether proprietary customer distribution or physical unit margin remains."
                  : "那两家在观察期具备正向经营现金流的企业从未把生存押在出售 AI 工具本身：它们早已拥有跑通多年的跨境电商盘面，只把模型用作选品和多语种提效插件。把公司简介里所有的「AI」「Agent」剥离后，看手上是否还剩真实的客户分发权或供应链毛利，依然是最可靠的验真标准。"}
              </p>
            </section>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-4">
          <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Study Notes" : "页边注记"}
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
    </PageFade>
  );
}
