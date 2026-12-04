"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NoteMeta } from "@/lib/notes";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function NotesIndexView({ recentEssays }: { recentEssays: NoteMeta[] }) {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <header className="max-w-3xl pb-12 border-b border-[var(--hairline)] mb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "04 / NOTES & CURATIONS" : "04 / 随笔、书评与策展"}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
          {lang === "en"
            ? "Essays, Book Reviews & Marginalia"
            : "随笔、书评与个人策展档案"}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Unhurried writing across fieldwork observations, spatial storytelling, museum exhibitions, and decision frameworks."
            : "记录田野观察、空间叙事方法论、美术馆展览札记以及个人书架上的长期思考。"}
        </p>
      </header>

      {/* Two Section Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-y border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)] mb-20">
        <Link
          href="/notes/essays"
          className="group py-10 md:pr-10 flex flex-col justify-between"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
              01 / MDX ARCHIVE
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-3">
              {lang === "en" ? "Essays & Book Reviews" : "随笔与深度书评"}
            </h2>
            <p className="text-sm text-[#6B6862] dark:text-[#9B968E] mb-6">
              {lang === "en"
                ? "Bilingual long-form dispatches from North America fieldwork and spatial policy cartography."
                : "中英双语长文随笔：记录北美田野观察与空间制图实践。"}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
            <span>{lang === "en" ? "Open Essays" : "阅读随笔"}</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>

        <Link
          href="/notes/curations"
          className="group py-10 md:pl-10 flex flex-col justify-between"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
              02 / TASTE & SHELVES
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-3">
              {lang === "en" ? "Curations & Marginalia" : "策展、艺评与书单"}
            </h2>
            <p className="text-sm text-[#6B6862] dark:text-[#9B968E] mb-6">
              {lang === "en"
                ? "Art & Exhibitions, Systems & Strategy (including F1 & game theory), and Reading List."
                : "美术馆展览反思、系统与博弈策略框架，以及个人长期书单。"}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
            <span>{lang === "en" ? "Browse Shelves" : "浏览策展架"}</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>

      {/* Latest Essays Preview */}
      <div>
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B6862] dark:text-[#9B968E] mb-6">
          {lang === "en" ? "Recent Essays" : "近期随笔"}
        </h3>
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {recentEssays.map((essay) => (
            <Link
              key={essay.slug}
              href={`/notes/essays/${essay.slug}`}
              className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                {essay.date} · {lang === "zh" ? essay.category_zh : essay.category}
              </div>
              <div className="md:col-span-8">
                <div className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-1.5">
                  {lang === "zh" ? essay.title_zh : essay.title_en}
                </div>
                <p className="text-sm text-[#6B6862] dark:text-[#9B968E]">
                  {lang === "zh" ? essay.summary_zh : essay.summary_en}
                </p>
              </div>
              <div className="md:col-span-1 flex md:justify-end">
                <ArrowRight className="h-4 w-4 text-[#6B6862] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageFade>
  );
}
