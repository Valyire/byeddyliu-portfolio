"use client";

import React from "react";
import Link from "next/link";
import type { NoteMeta } from "@/lib/notes";
import curationsData from "@/data/curations.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function NotesIndexView({ recentEssays }: { recentEssays: NoteMeta[] }) {
  const { lang } = useLanguage();
  const { shelves } = curationsData;
  const featuredEssays = recentEssays.filter((e) => e.featured);
  const archiveNotes = recentEssays.filter((e) => !e.featured);

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      <header className="max-w-3xl pb-10 border-b border-[var(--hairline)] mb-12">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "Notes & Curations" : "随笔与阅读切片"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Personal Essays, Book Reviews & Marginalia"
            : "个人随笔、长文书评与长期书架"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E] mb-5">
          {lang === "en"
            ? "Unhurried writing across environmental path dependence, social history through literature, museum architecture, and constraint-based strategy."
            : "收录环境路径依赖、文学社会史、博物馆空间尺度与约束博弈观察；商业田野档案请见「实践 / Ventures」板块。"}
        </p>
        <div className="flex items-center gap-5 text-xs font-mono">
          <a
            href="#essays"
            className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
          >
            {lang === "en" ? "Essays ↓" : "随笔短文 ↓"}
          </a>
          <a
            href="#curations"
            className="text-[#6B6862] dark:text-[#9B968E] underline decoration-[var(--hairline)] underline-offset-4 hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
          >
            {lang === "en" ? "Curations & Shelves ↓" : "阅读与书架 ↓"}
          </a>
        </div>
      </header>

      {/* Section 1: Essays */}
      <section id="essays" className="scroll-mt-24 pb-16 border-b border-[var(--hairline)]">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Essays" : "随笔短文"}
          </h2>
          <span className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
            {featuredEssays.length} {lang === "en" ? "featured" : "篇精选"}
          </span>
        </div>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {featuredEssays.map((essay) => (
            <Link
              key={essay.slug}
              href={`/notes/${essay.slug}`}
              className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors px-2 -mx-2"
            >
              <div className="md:col-span-3 text-xs text-[#6B6862] dark:text-[#9B968E]">
                <span className="font-mono">{essay.date}</span>
                <span className="mx-1.5">·</span>
                <span className="text-[#7C2D36] dark:text-[#C05A66]">
                  {lang === "zh" ? essay.category_zh : essay.category}
                </span>
              </div>
              <div className="md:col-span-9 max-w-[65ch]">
                <div className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-1.5">
                  {lang === "zh" ? essay.title_zh : essay.title_en}
                </div>
                <p className="text-[14.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                  {lang === "zh" ? essay.summary_zh : essay.summary_en}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {archiveNotes.length > 0 && (
          <div className="mt-8 pt-6 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6862] dark:text-[#9B968E]">
              {lang === "en" ? "Working Method Notes" : "方法论与延伸记录"}
            </div>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {archiveNotes.map((note) => (
                <Link
                  key={note.slug}
                  href={`/notes/${note.slug}`}
                  className="group py-4 grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors px-2 -mx-2"
                >
                  <div className="md:col-span-3 font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                    {note.date} · {lang === "zh" ? note.category_zh : note.category}
                  </div>
                  <div className="md:col-span-9 font-editorial text-lg text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                    {lang === "zh" ? note.title_zh : note.title_en}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 2: Curations & Marginalia */}
      <section id="curations" className="scroll-mt-24 pt-16 space-y-14">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Curations & Marginalia" : "阅读、空间与策略切片"}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en"
              ? "Three Curated Shelves"
              : "三组长期书架与空间策展"}
          </h2>
        </div>

        <div className="space-y-14">
          {shelves.map((shelf) => (
            <section
              key={shelf.id}
              className="pt-10 border-t border-[var(--hairline)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-24">
                <div className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {shelf.index}
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
                  {shelf.title[lang]}
                </h3>
                <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                  {shelf.intro[lang]}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                {shelf.items.map((entry, idx) => (
                  <div key={idx} className="py-6 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                      <h4 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
                        {entry.title[lang]}
                      </h4>
                      <span className="text-xs text-[#7C2D36] dark:text-[#C05A66] shrink-0">
                        {entry.tag[lang]}
                      </span>
                    </div>
                    <p className="max-w-[65ch] text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                      {entry.note[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </PageFade>
  );
}
