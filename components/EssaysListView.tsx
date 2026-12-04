"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import type { NoteMeta } from "@/lib/notes";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function EssaysListView({ essays }: { essays: NoteMeta[] }) {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const post of essays) {
      map.set(post.category, post.category_zh);
    }
    return Array.from(map.entries());
  }, [essays]);

  const filtered = useMemo(() => {
    return essays.filter((post) => {
      const catOk =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      if (!q) return catOk;
      const text = `${post.title_en} ${post.title_zh} ${post.summary_en} ${post.summary_zh}`.toLowerCase();
      return catOk && text.includes(q);
    });
  }, [essays, selectedCategory, query]);

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Notes" : "返回随笔总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "ESSAYS & BOOK REVIEWS" : "随笔与深度书评"}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
          {lang === "en" ? "Long-Form Field Notes" : "田野长文与思想札记"}
        </h1>
      </header>

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--hairline)] mb-8">
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`pb-1.5 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6]"
                : "border-transparent text-[#6B6862] dark:text-[#9B968E]"
            }`}
          >
            {lang === "en" ? "All" : "全部"}
          </button>
          {categories.map(([enCat, zhCat]) => (
            <button
              key={enCat}
              type="button"
              onClick={() => setSelectedCategory(enCat)}
              className={`pb-1.5 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                selectedCategory === enCat
                  ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6]"
                  : "border-transparent text-[#6B6862] dark:text-[#9B968E]"
              }`}
            >
              {lang === "zh" ? zhCat : enCat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#6B6862]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "en" ? "Search essays..." : "搜索标题或摘要..."
            }
            className="w-full rounded-full border border-[var(--hairline)] bg-transparent pl-9 pr-4 py-1.5 text-xs focus:border-[#7C2D36] focus:outline-none"
          />
        </div>
      </div>

      <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/notes/essays/${post.slug}`}
            className="group py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
          >
            <div className="md:col-span-3 font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
              {post.date} · {post.readingTime}
              <div className="text-[#7C2D36] dark:text-[#C05A66] mt-1">
                {lang === "zh" ? post.category_zh : post.category}
              </div>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-2">
                {lang === "zh" ? post.title_zh : post.title_en}
              </h2>
              <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {lang === "zh" ? post.summary_zh : post.summary_en}
              </p>
            </div>
            <div className="md:col-span-1 flex md:justify-end">
              <ArrowRight className="h-4 w-4 text-[#6B6862] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </PageFade>
  );
}
