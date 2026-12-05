"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, type FeaturedWorkItem } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

export function HomeView() {
  const { lang } = useLanguage();
  const [hoveredWork, setHoveredWork] = useState<FeaturedWorkItem | null>(null);
  const previewWork = hoveredWork ?? siteConfig.featuredWorks[0];

  return (
    <div>
      {/* 1. Full-Viewport (100vh) Atmospheric Hero — Quiet Bottom-Left Anchor */}
      <section className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-[#111110] text-[#EFECE6]">
        {/* Restrained entrance + slow film drift */}
        <motion.div
          initial={{ opacity: 0.88, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.heroImageUrl}
            alt="Victoria Harbour in morning mist"
            className="h-full w-full object-cover animate-ken-burns opacity-80"
          />
        </motion.div>

        {/* Bottom-weighted gradient scrim for effortless contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111110]/30 via-[#111110]/35 to-[#111110]/90"
        />

        {/* Delicate static film-grain texture */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045] mix-blend-overlay"
        >
          <filter id="hero-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-grain)" />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 pb-14 sm:pb-20 pt-32"
        >
          <p className="text-xs text-[#EFECE6]/65 tracking-wide mb-3">
            {siteConfig.domain} — {siteConfig.person.baseLocation[lang]}
          </p>

          <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-[-0.015em] text-[#EFECE6]">
            <span className="italic">Eddy</span> Liu · 刘浩一
          </h1>

          <p className="mt-4 max-w-xl text-[15.5px] leading-[1.75] text-[#EFECE6]/85">
            {siteConfig.person.heroIntro[lang]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 text-xs text-[#EFECE6]/75">
            <a
              href="#index"
              className="border-b border-[#EFECE6]/40 pb-0.5 hover:text-white hover:border-white transition-colors"
            >
              {lang === "en" ? "Selected works ↓" : "近期工作索引 ↓"}
            </a>
            <Link
              href="/about"
              className="border-b border-transparent pb-0.5 hover:border-[#EFECE6]/50 hover:text-white transition-colors"
            >
              {lang === "en" ? "About & CV" : "关于与履历"}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 2. Asymmetric Two-Column Swiss Editorial Index */}
      <section
        id="index"
        className="mx-auto max-w-7xl px-6 sm:px-10 py-20 sm:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Rail (~30%): Intro + Currently/Now + Hover Preview */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            <div className="space-y-3">
              <h2 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en" ? "Fieldwork, Policy & Tools" : "研究、田野与工具"}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en"
                  ? "Most pages here document actual work rather than tidy summaries—from auditing war-spending tables at Brown to walking grocery aisles in California."
                  : "这里记录的大多是具体做过的事：从布朗大学的战争财政表格核对，到加州商超货架旁的一手笔记。"}
              </p>
              <div className="flex items-center gap-5 pt-1 text-xs">
                <Link
                  href="/about"
                  className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
                >
                  {lang === "en" ? "Background & CVs" : "个人履历"}
                </Link>
                <Link
                  href="/notes"
                  className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
                >
                  {lang === "en" ? "Essays & Curations" : "随笔与书架"}
                </Link>
              </div>
            </div>

            {/* Compact Currently / Now Block */}
            <div className="border-t border-[var(--hairline)] pt-6 space-y-3.5">
              <div className="flex items-baseline justify-between text-xs text-[#6B6862] dark:text-[#9B968E]">
                <span className="font-medium text-[#161615] dark:text-[#EFECE6]">
                  {lang === "en" ? "Currently" : "近期状态"}
                </span>
                <span>{siteConfig.now.updated}</span>
              </div>

              <dl className="space-y-3">
                {siteConfig.now.items.map((item) => (
                  <div key={item.label.en} className="text-xs leading-relaxed">
                    <dt className="text-[#7C2D36] dark:text-[#C05A66] mb-0.5">
                      {item.label[lang]}
                    </dt>
                    <dd className="text-[#6B6862] dark:text-[#9B968E]">
                      {item.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Desktop Interactive Hover-Preview Thumbnail */}
            {previewWork && (
              <div className="hidden lg:block border-t border-[var(--hairline)] pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={previewWork.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="space-y-2.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewWork.imageUrl}
                        alt={previewWork.title[lang]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                      {previewWork.caption[lang]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </aside>

          {/* Right Curated Index (~70%): Hairline-Divided Rows */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between gap-4 pb-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en" ? "Selected Works" : "代表研究与实践索引"}
              </h2>
              <span className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                {siteConfig.featuredWorks.length}{" "}
                {lang === "en" ? "entries" : "项记录"}
              </span>
            </div>

            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {siteConfig.featuredWorks.map((work) => (
                <Link
                  key={work.slug}
                  href={work.href}
                  onMouseEnter={() => setHoveredWork(work)}
                  onFocus={() => setHoveredWork(work)}
                  className="group block py-6 sm:py-7 transition-colors hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 px-2 -mx-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                      {work.title[lang]}
                    </h3>
                    <span className="text-xs text-[#6B6862] dark:text-[#9B968E] shrink-0">
                      {work.domain[lang]} · {work.year}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[65ch] text-[14.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                    {work.summary[lang]}
                  </p>
                </Link>
              ))}
            </div>

            {/* Quiet Archive Navigation */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#6B6862] dark:text-[#9B968E]">
              <span>
                {lang === "en" ? "Full archives:" : "完整分类索引："}
              </span>
              <Link
                href="/research"
                className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
              >
                {lang === "en" ? "Research" : "学术与政策研究"}
              </Link>
              <Link
                href="/ventures"
                className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
              >
                {lang === "en" ? "Ventures & Fieldwork" : "商业与田野"}
              </Link>
              <Link
                href="/lab"
                className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
              >
                {lang === "en" ? "Software & Lab" : "工具实验室"}
              </Link>
              <Link
                href="/notes"
                className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
              >
                {lang === "en" ? "Notes & Reading" : "随笔与阅读"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
