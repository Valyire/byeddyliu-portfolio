"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { NoteMeta, TocItem } from "@/lib/notes";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

interface EssayArticleViewProps {
  meta: NoteMeta;
  tocEn: TocItem[];
  tocZh: TocItem[];
  enNode: React.ReactNode;
  zhNode: React.ReactNode;
}

export function EssayArticleView({
  meta,
  tocEn,
  tocZh,
  enNode,
  zhNode,
}: EssayArticleViewProps) {
  const { lang, setLang } = useLanguage();

  const activeToc = lang === "zh" ? tocZh : tocEn;
  const activeTitle = lang === "zh" ? meta.title_zh : meta.title_en;
  const activeSummary = lang === "zh" ? meta.summary_zh : meta.summary_en;
  const activeCategory = lang === "zh" ? meta.category_zh : meta.category;

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/notes/essays"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Essays" : "返回随笔列表"}</span>
        </Link>

        <div className="inline-flex items-center rounded-full border border-[var(--hairline)] p-0.5">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded-full text-xs font-mono cursor-pointer ${
              lang === "en"
                ? "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110]"
                : "text-[#6B6862] dark:text-[#9B968E]"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang("zh")}
            className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
              lang === "zh"
                ? "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110]"
                : "text-[#6B6862] dark:text-[#9B968E]"
            }`}
          >
            中文
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <article className="lg:col-span-8 min-w-0">
          <header className="mb-10 pb-8 border-b border-[var(--hairline)]">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#6B6862] dark:text-[#9B968E] mb-4">
              <span className="uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66]">
                {activeCategory}
              </span>
              <span>·</span>
              <span>{meta.date}</span>
              <span>·</span>
              <span>{meta.readingTime}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] leading-[1.08] mb-5">
              {activeTitle}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
              {activeSummary}
            </p>
          </header>

          <div className="max-w-none">{lang === "zh" ? zhNode : enNode}</div>
        </article>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6862] dark:text-[#9B968E] mb-4">
              {lang === "en" ? "Contents" : "目录"}
            </div>

            {activeToc.length === 0 ? (
              <p className="text-xs text-[#6B6862]">
                {lang === "en" ? "No sections indexed." : "暂无目录章节。"}
              </p>
            ) : (
              <nav aria-label="Table of contents" className="space-y-2.5">
                {activeToc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block text-xs sm:text-sm leading-snug text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors ${
                      item.level === 3
                        ? "pl-4 text-xs opacity-85"
                        : "text-[#161615] dark:text-[#EFECE6]"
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
    </PageFade>
  );
}
