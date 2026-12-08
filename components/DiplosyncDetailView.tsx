"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";
import { CaseMetadataBar } from "./EditorialCasePrimitives";
import { DiplosyncWorkflowDiagram } from "./DiplosyncWorkflowDiagram";

export function DiplosyncDetailView() {
  const { lang } = useLanguage();

  const meta = {
    role: {
      en: "Personal AI Prototype (Google AI Studio)",
      zh: "个人独立开发 AI 原型（Google AI Studio）",
    },
    period: "Jan 2026",
    location: {
      en: "International Relations & Policy Writing",
      zh: "国际关系研究与公共政策写作",
    },
    methods: {
      en: [
        "Google AI Studio",
        "Search-Grounded Retrieval",
        "IR Strategic Framing",
        "Context-Aware Outlining",
      ],
      zh: [
        "Google AI Studio",
        "实时检索锚定",
        "国际关系战略推演",
        "长文结构组织",
      ],
    },
  };

  const problems = [
    {
      title:
        lang === "en"
          ? "01. Citation Drift Disconnected from Live Sources"
          : "01. 脱离实时信源的引文漂移与编造",
      body:
        lang === "en"
          ? "Ask an ungrounded general-purpose chatbot about recent maritime incidents, bilateral communiques, or UN resolution clauses and it will invent confident dates or document references from stale parametric weights. For academic or policy briefs, one fabricated citation voids an entire draft."
          : "向未接入实时检索的通用聊天模型询问近期海上动态、双边声明或联合国决议条款，它常常会凭压缩记忆自信拼凑出并不存在的日期或文件号；在学术论文和政策简报里，只要错了一处来源整篇都会失效。",
    },
    {
      title:
        lang === "en"
          ? "02. Surface-Level Summaries That Flatten Strategy"
          : "02. 过于扁平的表面总结，抹平真实战略张力",
      body:
        lang === "en"
          ? "Default chat responses default to generic balanced bullet points ('on one hand… on the other hand…') that erase historical asymmetry, domestic legislative constraints, and legal standing under treaties."
          : "常规模型极易退化成四平八稳的“一方面……另一方面……”格式腔，抹掉了各行为体在历史叙事、国内立法制衡与国际法理位置上的结构性不对称。",
    },
    {
      title:
        lang === "en"
          ? "03. Fragmented Context Across Multi-Source Drafts"
          : "03. 多文献并发写作时的上下文碎片化",
      body:
        lang === "en"
          ? "Copying passages manually between treaty PDFs, think-tank memos, and a prose editor breaks continuity—making it hard to keep multi-thousand-word policy drafts coherent from hypothesis to evidence."
          : "在原始公报、智库 PDF 与长文编辑器之间反复复制粘贴，很快就会打断论证线，使几千字的比较政策稿前后难以保持逻辑紧凑。",
    },
  ];

  const marginNotes = [
    {
      label: { en: "Build Environment", zh: "构建环境" },
      text: {
        en: "Prototyped in Google AI Studio (January 2026) directly around my own IR and MPA policy-drafting habits.",
        zh: "2026 年 1 月在 Google AI Studio 围绕个人国际关系与公共事务写作流程构建的实用原型。",
      },
    },
    {
      label: { en: "Upstream Pairing", zh: "上游工具协同" },
      text: {
        en: "Receives curated signals and verified primary files upstream from OSINT Nexus before synthesis begins.",
        zh: "由上游 OSINT Nexus 收集、去噪并经人工核验后，再交由 Diplosync 进入结构化论证。",
      },
    },
  ];

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Lab" : "返回数字实验室"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en"
            ? "Builder's Note · Software Prototype"
            : "开发者手记 · 个人研究原型"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Diplosync: IR Academic Research & Policy Writing Workspace"
            : "Diplosync · 国际关系研究与政策写作工作台"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "A Google AI Studio prototype I built in January 2026 to ground International Relations reasoning in live sources and organize multi-document academic and policy drafts without chatbot fluff."
            : "2026 年 1 月我在 Google AI Studio 为自己搭建的国际关系学术原型：强制将观点锚定回实时检索的一手信源，配合深度战略推理与长文组织结构。"}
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
          {/* The Problem I Built It For */}
          <div className="max-w-[68ch] space-y-6">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "The Problem I Built It For"
                : "我为了解决哪三处具体痛点而做它"}
            </h2>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {problems.map((p) => (
                <div key={p.title} className="py-5 space-y-1.5">
                  <h3 className="font-editorial text-xl text-[#161615] dark:text-[#EFECE6]">
                    {p.title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bespoke Visual Component 2: Three-Pillar Workflow Diagram */}
          <DiplosyncWorkflowDiagram />

          {/* Illustrative Worked Example */}
          <section className="my-10 border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60 p-6 sm:p-8 space-y-6">
            <div className="border-b border-[var(--hairline)] pb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Illustrative Worked Example"
                  : "实证研判流程示意"}
              </h2>
              <span className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                {lang === "en" ? "3-Step Provenance Audit" : "三步溯源核验流"}
              </span>
            </div>

            <div className="divide-y divide-[var(--hairline)]">
              <div className="pb-5 space-y-1.5">
                <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                  Step 01 · {lang === "en" ? "Input Corpus" : "输入语料底座"}
                </div>
                <p className="text-[14px] leading-[1.7] text-[#161615]/85 dark:text-[#EFECE6]/85">
                  {lang === "en"
                    ? "Load a dated primary diplomatic communiqué alongside newly published international relations journal articles and the researcher's own archival policy notes."
                    : "导入带明确签署日期的一手外交公报原文，并列近期出版的国际关系学术期刊文献与个人既有实证研究底稿。"}
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                  Step 02 · {lang === "en" ? "Grounded Synthesis" : "检索锚定草稿"}
                </div>
                <p className="text-[14px] leading-[1.7] text-[#161615]/85 dark:text-[#EFECE6]/85">
                  {lang === "en"
                    ? "Generate structured comparative analytical paragraphs with inline passage attribution—forcing every treaty article or maritime zone claim back to an exact uploaded source."
                    : "生成结构化对比分析段落，每条条约条款、海岸警卫规则或机构引文均附随逐段原文锚定，消除脱离底稿的虚构推论。"}
                </p>
              </div>

              <div className="pt-5 space-y-1.5">
                <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                  Step 03 · {lang === "en" ? "Human Editorial Audit" : "人工批判终审"}
                </div>
                <p className="text-[14px] leading-[1.7] text-[#161615]/85 dark:text-[#EFECE6]/85">
                  {lang === "en"
                    ? "Highlighted editorial margin check: the researcher explicitly flags and rejects an over-generalized causal leap—or an overly hedged symmetrical conclusion produced by safety-aligned defaults—before committing text to the policy brief."
                    : "研究者人工复核闸口：标出并删改模型因安全对齐倾向产生的折中模棱两可结论，或跨文献不当外推的因果跳跃，确保定稿备忘录逻辑自洽且保留明确政策判断。"}
                </p>
              </div>
            </div>
          </section>

          {/* Cross-Link Card: The Two-Tool Research Stack */}
          <section className="mt-14 border border-[var(--hairline)]">
            <div className="border-b border-[var(--hairline)] px-6 py-4 flex flex-wrap items-baseline justify-between gap-2 bg-[#ECE8E0]/45 dark:bg-[#1A1917]/60">
              <h2 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "The Two-Tool Research Stack"
                  : "双工具研究协作链：从信源监测到成文论证"}
              </h2>
              <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                OSINT Nexus → Diplosync
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
              <Link
                href="/lab/osint-nexus"
                className="group p-6 space-y-2.5 hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  <span>{lang === "en" ? "Upstream · OSINT Nexus" : "上游 · OSINT Nexus"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
                <p className="text-[14px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                  {lang === "en"
                    ? "Real-time open-source collection (Official Portals / Telegram / X) → Personal Knowledge Base → Maltego & Esri ArcGIS mapping → Human-in-the-loop judgment via custom research skill."
                    : "多渠道公开信号实时采集（官方门户 / Telegram / X）→ 个人知识库沉淀 → Maltego 实体关联与 Esri ArcGIS 空间映射 → 配合自定义研究工作流完成人工交叉研判。"}
                </p>
              </Link>

              <div className="p-6 space-y-2.5">
                <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
                  {lang === "en" ? "Downstream · Diplosync" : "下游 · Diplosync"}
                </div>
                <p className="text-[14px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                  {lang === "en"
                    ? "Search-grounded IR theoretical reasoning & context-aware long-form academic/policy writing built from curated primary records."
                    : "基于上游核验过的一手记录展开检索锚定地缘推理，并组织出逻辑严密、可追溯出处的长篇学术论文与政策简报。"}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Sticky Margin Notes */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-5">
          <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Builder Notes" : "开发手记"}
          </div>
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
        </aside>
      </div>
    </PageFade>
  );
}
