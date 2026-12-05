"use client";

import React from "react";
import Link from "next/link";
import type { NoteMeta } from "@/lib/notes";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function NotesIndexView({ recentEssays }: { recentEssays: NoteMeta[] }) {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      <header className="max-w-3xl pb-10 border-b border-[var(--hairline)] mb-14">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "Notes & Curations" : "随笔与阅读策展"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Essays, Book Reviews & Marginalia"
            : "随笔、书评与个人笔记"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Unhurried writing across fieldwork observations, spatial cartography, museum visits, and books on my desk."
            : "记录田野观察、空间叙事笔记、美术馆看展感受与书桌手边的长期阅读。"}
        </p>
      </header>

      {/* Two Section Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-y border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)] mb-16">
        <Link
          href="/notes/essays"
          className="group py-8 md:pr-10 flex flex-col justify-between"
        >
          <div>
            <div className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-2">
              {lang === "en" ? "Long-Form MDX" : "双语长文随笔"}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-2.5">
              {lang === "en" ? "Essays & Book Reviews" : "随笔与深度书评"}
            </h2>
            <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E] mb-5">
              {lang === "en"
                ? "Bilingual dispatches from North America fieldwork and spatial policy cartography."
                : "记录北美田野观察与空间制图实践的双语随笔。"}
            </p>
          </div>
          <span className="text-xs text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 group-hover:decoration-[#7C2D36] dark:group-hover:decoration-[#C05A66]">
            {lang === "en" ? "Open essays →" : "阅读随笔 →"}
          </span>
        </Link>

        <Link
          href="/notes/curations"
          className="group py-8 md:pl-10 flex flex-col justify-between"
        >
          <div>
            <div className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-2">
              {lang === "en" ? "Shelves & Marginalia" : "策展架与书目"}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-2.5">
              {lang === "en" ? "Curations & Marginalia" : "看展、策略与书架"}
            </h2>
            <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E] mb-5">
              {lang === "en"
                ? "Museum architecture notes, recurring game-theory patterns, and books within arm's reach."
                : "美术馆建筑观察、F1 与博弈笔记，以及常翻的四本书。"}
            </p>
          </div>
          <span className="text-xs text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 group-hover:decoration-[#7C2D36] dark:group-hover:decoration-[#C05A66]">
            {lang === "en" ? "Browse shelves →" : "浏览策展架 →"}
          </span>
        </Link>
      </div>

      {/* Latest Essays Index */}
      <div>
        <h3 className="text-xs font-medium text-[#6B6862] dark:text-[#9B968E] mb-5">
          {lang === "en" ? "Recent Essays" : "近期随笔"}
        </h3>
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {recentEssays.map((essay) => (
            <Link
              key={essay.slug}
              href={`/notes/essays/${essay.slug}`}
              className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors px-2 -mx-2"
            >
              <div className="md:col-span-3 text-xs text-[#6B6862] dark:text-[#9B968E]">
                {essay.date} · {lang === "zh" ? essay.category_zh : essay.category}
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
      </div>
    </PageFade>
  );
}
