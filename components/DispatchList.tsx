"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search } from "lucide-react";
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
          ? "mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
          : "border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0D1322]/60"
      }
    >
      <div
        className={
          showFilters
            ? ""
            : "mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
        }
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E11D48] mb-2">
              {lang === "en" ? "PERSONAL IP DISPATCH" : "深度洞察专栏"}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              {lang === "en"
                ? "Field Memos & Strategy Dispatches"
                : "跨境增长实操与政策一线洞察"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {lang === "en"
                ? "Bilingual MDX essays on cross-border acquisition funnels, Hong Kong market entry, and AI commercialization governance."
                : "中英双语持续更新：聚焦香港高客单获客闭环、北美出海 GTM 与 AI 产业尽调方法论。"}
            </p>
          </div>

          {!showFilters && (
            <Link
              href="/dispatch"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E11D48] hover:underline self-start sm:self-auto"
            >
              <span>{lang === "en" ? "View All Dispatches" : "浏览全部专栏文章"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Search & Filter Bar on /dispatch */}
        {showFilters && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "All"
                    ? "bg-[#E11D48] text-white"
                    : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                }`}
              >
                {lang === "en" ? "All Topics" : "全部主题"}
              </button>
              {categories.map(([enCat, zhCat]) => (
                <button
                  key={enCat}
                  type="button"
                  onClick={() => setSelectedCategory(enCat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === enCat
                      ? "bg-[#E11D48] text-white"
                      : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {lang === "zh" ? zhCat : enCat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "en" ? "Search dispatches..." : "搜索文章关键词..."
                }
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#E11D48] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Cards */}
        {filteredPosts.length === 0 ? (
          <div className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {lang === "en"
              ? "No dispatches matched your filter."
              : "未找到匹配筛选条件的文章。"}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/dispatch/${post.slug}`}
                className="group glass-panel flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:border-[#E11D48]/60 transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-[#E11D48] dark:text-rose-400">
                      <BookOpen className="h-3 w-3" />
                      {lang === "zh" ? post.category_zh : post.category}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readingTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#E11D48] dark:group-hover:text-rose-400 transition-colors leading-snug mb-2.5">
                    {lang === "zh" ? post.title_zh : post.title_en}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-5">
                    {lang === "zh" ? post.summary_zh : post.summary_en}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#E11D48] transition-colors">
                  <span>
                    {lang === "en" ? "Read Bilingual Brief" : "阅读全文（支持中英切换）"}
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
