"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, List, ArrowUpRight } from "lucide-react";
import type { DispatchPostMeta, TocItem } from "@/lib/dispatch";
import { useLanguage } from "./LanguageProvider";

interface DispatchArticleViewProps {
  meta: DispatchPostMeta;
  tocEn: TocItem[];
  tocZh: TocItem[];
  enNode: React.ReactNode;
  zhNode: React.ReactNode;
}

export function DispatchArticleView({
  meta,
  tocEn,
  tocZh,
  enNode,
  zhNode,
}: DispatchArticleViewProps) {
  const { lang, setLang, openContactModal } = useLanguage();

  const activeToc = lang === "zh" ? tocZh : tocEn;
  const activeTitle = lang === "zh" ? meta.title_zh : meta.title_en;
  const activeSummary = lang === "zh" ? meta.summary_zh : meta.summary_en;
  const activeCategory = lang === "zh" ? meta.category_zh : meta.category;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Breadcrumb + Inline Language Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/dispatch"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#E11D48] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "en" ? "Back to Dispatch" : "返回专栏列表"}</span>
        </Link>

        <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold cursor-pointer ${
              lang === "en"
                ? "bg-[#E11D48] text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            English Brief
          </button>
          <button
            type="button"
            onClick={() => setLang("zh")}
            className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
              lang === "zh"
                ? "bg-[#E11D48] text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            中文深度版
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Article Column */}
        <article className="lg:col-span-8 min-w-0">
          <header className="mb-8 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="rounded-md border border-rose-500/25 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-[#E11D48] dark:text-rose-400">
                {activeCategory}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                {meta.date}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                {meta.readingTime}
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mb-4">
              {activeTitle}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {activeSummary}
            </p>
          </header>

          {/* Rendered MDX Body */}
          <div className="max-w-none">{lang === "zh" ? zhNode : enNode}</div>

          {/* Article Bottom Advisory Banner */}
          <div className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#F59E0B] mb-1">
                {lang === "en" ? "DIRECT ADVISORY" : "业务探讨与顾问合作"}
              </div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {lang === "en"
                  ? "Need a tailored cross-border funnel audit or market intelligence brief?"
                  : "需要针对贵司业务定制跨境获客漏斗拆解或市场情报尽调？"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openContactModal("track-b")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D48] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-rose-700 transition-colors shrink-0 cursor-pointer"
            >
              <span>{lang === "en" ? "Initiate Dialogue" : "预约 1v1 沟通"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        {/* Sticky Table of Contents Sidebar */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-5">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              <List className="h-4 w-4 text-[#E11D48]" />
              <span>{lang === "en" ? "On This Brief" : "本文目录"}</span>
            </div>

            {activeToc.length === 0 ? (
              <p className="text-xs text-slate-500">
                {lang === "en" ? "No sections indexed." : "暂无目录章节。"}
              </p>
            ) : (
              <nav aria-label="Table of contents" className="space-y-2">
                {activeToc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block text-xs sm:text-sm leading-snug text-slate-600 dark:text-slate-300 hover:text-[#E11D48] dark:hover:text-rose-400 transition-colors ${
                      item.level === 3 ? "pl-3.5 text-slate-500 dark:text-slate-400" : "font-medium"
                    }`}
                  >
                    {item.text}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
