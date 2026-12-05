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
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/notes/essays"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Essays" : "返回随笔列表"}</span>
        </Link>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`cursor-pointer ${
              lang === "en"
                ? "text-[#161615] dark:text-[#EFECE6] underline underline-offset-4 font-medium"
                : "text-[#6B6862] dark:text-[#9B968E]"
            }`}
          >
            English
          </button>
          <span className="text-[#6B6862]">/</span>
          <button
            type="button"
            onClick={() => setLang("zh")}
            className={`cursor-pointer ${
              lang === "zh"
                ? "text-[#161615] dark:text-[#EFECE6] underline underline-offset-4 font-medium"
                : "text-[#6B6862] dark:text-[#9B968E]"
            }`}
          >
            中文
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <article className="lg:col-span-8 min-w-0">
          <div className="max-w-[68ch]">
            <header className="mb-10 pb-8 border-b border-[var(--hairline)]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] mb-4">
                <span className="text-[#7C2D36] dark:text-[#C05A66]">
                  {activeCategory}
                </span>
                <span>·</span>
                <span>{meta.date}</span>
                <span>·</span>
                <span>{meta.readingTime}</span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
                {activeTitle}
              </h1>

              <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {activeSummary}
              </p>
            </header>

            <div>{lang === "zh" ? zhNode : enNode}</div>
          </div>
        </article>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8">
            <div className="text-xs font-medium text-[#6B6862] dark:text-[#9B968E] mb-4">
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
                    className={`block text-xs sm:text-[13px] leading-snug text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors ${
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
