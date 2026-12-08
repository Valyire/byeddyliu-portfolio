"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { DOCS_ASSETS, DOCS_BASE_URL } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

interface DossierDocument {
  id: string;
  tag: { en: string; zh: string };
  title: { en: string; zh: string };
  detail: { en: string; zh: string };
  href: string;
  availability: { en: string; zh: string };
}

const TARGETED_CVS: DossierDocument[] = [
  {
    id: "cv-policy-research",
    tag: { en: "Track 01", zh: "版本 01" },
    title: {
      en: "Curriculum Vitae — Policy Research & ESG Governance",
      zh: "个人履历 — 公共政策研究与 ESG 治理方向（2026）",
    },
    detail: {
      en: "Focused on Brown Watson Institute empirical tables, Esri ArcGIS StoryMaps, Environment California, and CSA fast-fashion framing research.",
      zh: "重点呈现布朗大学沃森研究所实证校验、Esri ArcGIS 空间制图、Environment California 流域法规追踪与 CSA 会议研究。",
    },
    href: DOCS_ASSETS.cvPolicyResearch,
    availability: { en: "PDF Ready", zh: "PDF 已就绪" },
  },
  {
    id: "cv-strategy-comms",
    tag: { en: "Track 02", zh: "版本 02" },
    title: {
      en: "Curriculum Vitae — Corporate Strategy & Cross-Border Comms",
      zh: "个人履历 — 企业战略传播与跨境增长方向（2026）",
    },
    detail: {
      en: "Highlights Bay Area and North American commercial fieldwork, Washington think-tank/media CRM orchestration, and multi-channel publishing.",
      zh: "梳理旧金山湾区与北美市场一线田野、华盛顿智库及政策媒体 CRM 外联以及多端双语内容编审项目。",
    },
    href: DOCS_ASSETS.cvStrategyComms,
    availability: { en: "PDF Ready", zh: "PDF 已就绪" },
  },
  {
    id: "cv-highered-ops",
    tag: { en: "Track 03", zh: "版本 03" },
    title: {
      en: "Curriculum Vitae — Higher Education & Program Operations",
      zh: "个人履历 — 高等教育学术协调与项目运营方向（2026）",
    },
    detail: {
      en: "Details Brown Capstone coordination, UC Davis Brick Seminar programming, peer-reviewed journal screening, and cross-institutional logistics.",
      zh: "记录布朗 MPA 课题统筹、UC Davis Brick Seminar 学术讲座策展、英文医学期刊初审及跨机构物资协调经验。",
    },
    href: DOCS_ASSETS.cvHigherEdOps,
    availability: { en: "PDF Ready", zh: "PDF 已就绪" },
  },
];

const MANUSCRIPTS_AND_BRIEFS: DossierDocument[] = [
  {
    id: "costs-of-war-brief",
    tag: { en: "Policy Brief", zh: "政策简报" },
    title: {
      en: "Capitol Hill One-Page Brief — Federal Spending & Employment Multipliers",
      zh: "国会山单页政策简报 — 联邦国防与民用部门就业乘数比较",
    },
    detail: {
      en: "Non-partisan one-page brief compiled alongside Brown Watson Institute Costs of War empirical tables (1:1 R/Excel verified).",
      zh: "协同布朗大学沃森研究所 Costs of War 实证数据编制，经 R 与 Excel 逐表 1:1 校验的无党派政策简报。",
    },
    href: DOCS_ASSETS.costsOfWarBrief,
    availability: { en: "R2 Bucket Asset", zh: "R2 存储档位" },
  },
  {
    id: "westernization-paradox",
    tag: { en: "Monograph", zh: "研究专论" },
    title: {
      en: "The Westernization Paradox of China's Middle Class (SOC 195 Monograph)",
      zh: "《中国中产阶层的“西方化悖论”》全本实证论文（SOC 195）",
    },
    detail: {
      en: "Quantitative survey synthesis testing Lipset's modernization hypothesis across Ningbo, Changsha (n=322), and CSIS demographic series.",
      zh: "结合宁波、长沙（n=322）问卷与 CSIS 分层数据检验李普塞特现代化理论的实证全文。",
    },
    href: DOCS_ASSETS.westernizationParadox,
    availability: { en: "R2 Bucket Asset", zh: "R2 存储档位" },
  },
  {
    id: "phd-proposal",
    tag: { en: "Proposal", zh: "研究计划" },
    title: {
      en: "Doctoral Research Outline — Environmental Governance & Regulatory Friction",
      zh: "博士研究计划概要 — 环境治理与跨区域监管执行摩擦",
    },
    detail: {
      en: "Extended research design linking statutory watershed mandates, supply-chain ESG accountability, and spatial evidence methods.",
      zh: "串联流域法规执行、跨境供应链 ESG 问责与空间制图实证方法论的研究计划概要。",
    },
    href: DOCS_ASSETS.phdResearchProposal,
    availability: { en: "R2 Bucket Asset", zh: "R2 存储档位" },
  },
];

function DossierTable({
  heading,
  items,
  lang,
}: {
  heading: string;
  items: DossierDocument[];
  lang: "en" | "zh";
}) {
  return (
    <section className="py-10 border-t border-[var(--hairline)]">
      <h2 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] mb-6">
        {heading}
      </h2>
      <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
        {items.map((doc) => (
          <div
            key={doc.id}
            className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
          >
            <div className="lg:col-span-3 flex items-center gap-3">
              <span className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                {doc.tag[lang]}
              </span>
              <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                · {doc.availability[lang]}
              </span>
            </div>

            <div className="lg:col-span-6 space-y-1.5 max-w-[60ch]">
              <h3 className="font-editorial text-xl text-[#161615] dark:text-[#EFECE6]">
                {doc.title[lang]}
              </h3>
              <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {doc.detail[lang]}
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66] transition-colors"
              >
                <span>{lang === "en" ? "Open PDF" : "打开 PDF"}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7C2D36] dark:text-[#C05A66]" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DossierView() {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Return to Profile" : "返回个人页面"}</span>
        </Link>

        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
          <Lock className="h-3 w-3" />
          <span>noindex · Zero Trust Access Ready</span>
        </div>
      </div>

      <header className="max-w-3xl mb-12 space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
          {lang === "en"
            ? "Private Reference Dossier"
            : "非公开档案与文件索引"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12]">
          {lang === "en"
            ? "Academic Manuscripts, Policy Briefs & Curricula Vitae"
            : "论文手稿、政策简报与定向履历归档"}
        </h1>
        <p className="text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? `Unlisted reference index intended for reviewers under Cloudflare Zero Trust Access. Document origin currently resolved via ${DOCS_BASE_URL}.`
            : `此页不列入导航与搜索引擎索引（X-Robots-Tag: noindex, nofollow），可配合 Cloudflare Zero Trust 访问策略使用。当前文档根路径解析为 ${DOCS_BASE_URL}。`}
        </p>
      </header>

      <DossierTable
        heading={
          lang === "en"
            ? "Targeted Curricula Vitae"
            : "分方向个人履历（3 份定向版本）"
        }
        items={TARGETED_CVS}
        lang={lang}
      />

      <DossierTable
        heading={
          lang === "en"
            ? "Policy Briefs & Research Manuscripts"
            : "政策简报与研究全文"
        }
        items={MANUSCRIPTS_AND_BRIEFS}
        lang={lang}
      />
    </PageFade>
  );
}
