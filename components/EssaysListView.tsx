"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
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
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Notes" : "返回随笔总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "Essays & Book Reviews" : "随笔与深度书评"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en" ? "Long-Form Field Notes" : "田野长文与思想札记"}
        </h1>
      </header>

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="flex flex-wrap gap-5">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`pb-1 text-xs border-b transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6] font-medium"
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
              className={`pb-1 text-xs border-b transition-colors cursor-pointer ${
                selectedCategory === enCat
                  ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6] font-medium"
                  : "border-transparent text-[#6B6862] dark:text-[#9B968E]"
              }`}
            >
              {lang === "zh" ? zhCat : enCat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#6B6862]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "en" ? "Search essays..." : "搜索标题或摘要..."
            }
            className="w-full border border-[var(--hairline)] bg-transparent pl-9 pr-3 py-1.5 text-xs focus:border-[#7C2D36] focus:outline-none"
          />
        </div>
      </div>

      <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/notes/essays/${post.slug}`}
            className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors px-2 -mx-2"
          >
            <div className="md:col-span-3 text-xs text-[#6B6862] dark:text-[#9B968E]">
              {post.date} · {post.readingTime}
              <div className="text-[#7C2D36] dark:text-[#C05A66] mt-1">
                {lang === "zh" ? post.category_zh : post.category}
              </div>
            </div>
            <div className="md:col-span-9 max-w-[65ch]">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-2">
                {lang === "zh" ? post.title_zh : post.title_en}
              </h2>
              <p className="text-[14.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                {lang === "zh" ? post.summary_zh : post.summary_en}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </PageFade>
  );
}
