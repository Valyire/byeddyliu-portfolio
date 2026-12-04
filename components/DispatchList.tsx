"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { DispatchPostMeta } from "@/lib/dispatch";
import { useLanguage } from "./LanguageProvider";

interface DispatchListProps {
  posts: DispatchPostMeta[];
  showFilters?: boolean;
}

export function DispatchList({ posts, showFilters = false }: DispatchListProps) {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const post of posts) {
      map.set(post.category, post.category_zh);
    }
    return Array.from(map.entries());
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const catMatch =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      if (!q) return catMatch;
      const text = `${post.title_en} ${post.title_zh} ${post.summary_en} ${post.summary_zh} ${post.category} ${post.category_zh}`.toLowerCase();
      return catMatch && text.includes(q);
    });
  }, [posts, selectedCategory, query]);

  return (
    <section
      id="dispatch"
      className={
        showFilters
          ? "mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10"
          : "border-y border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#181715]"
      }
    >
      <div
        className={
          showFilters
            ? ""
            : "mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-10"
        }
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[var(--hairline)] mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
              <span>04 /</span>
              <span>
                {lang === "en" ? "PERSONAL IP DISPATCH" : "深度洞察专栏"}
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] mb-3">
              {lang === "en"
                ? "Field Memos & Strategy Dispatches"
                : "跨境增长实操与政策一线洞察"}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6862] dark:text-[#9B968E]">
              {lang === "en"
                ? "Bilingual MDX essays on cross-border acquisition funnels, Hong Kong market entry, and AI commercialization governance."
                : "中英双语持续更新：聚焦香港高客单获客闭环、北美出海 GTM 与 AI 产业尽调方法论。"}
            </p>
          </div>

          {!showFilters && (
            <Link
              href="/dispatch"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] hover:underline self-start sm:self-end"
            >
              <span>
                {lang === "en" ? "All Dispatches" : "浏览全部专栏"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* Search & Filter Bar on /dispatch */}
        {showFilters && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[var(--hairline)]">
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
                {lang === "en" ? "All Topics" : "全部主题"}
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
                  lang === "en" ? "Search dispatches..." : "搜索文章关键词..."
                }
                className="w-full rounded-full border border-[var(--hairline)] bg-transparent pl-9 pr-4 py-1.5 text-xs text-[#161615] dark:text-[#EFECE6] placeholder:text-[#6B6862] focus:border-[#7C2D36] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Editorial Article Grid */}
        {filteredPosts.length === 0 ? (
          <div className="border-y border-[var(--hairline)] py-14 text-center text-sm text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "No dispatches matched your filter."
              : "未找到匹配筛选条件的文章。"}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
            {filteredPosts.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/dispatch/${post.slug}`}
                className={`group flex flex-col justify-between py-8 ${
                  idx % 2 === 0 ? "md:pr-10" : "md:pl-10"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                    <span className="uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66]">
                      {lang === "zh" ? post.category_zh : post.category}
                    </span>
                    <span>
                      {post.date} · {post.readingTime}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors leading-snug mb-3">
                    {lang === "zh" ? post.title_zh : post.title_en}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E] mb-6">
                    {lang === "zh" ? post.summary_zh : post.summary_en}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                  <span>
                    {lang === "en"
                      ? "Read Bilingual Brief"
                      : "阅读双语深度简报"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
