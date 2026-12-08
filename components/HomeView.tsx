"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig, type FeaturedWorkItem } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

export function HomeView() {
  const { lang } = useLanguage();
  const [hoveredWork, setHoveredWork] = useState<FeaturedWorkItem | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], [0.18, 0.58]);

  const activePreview =
    hoveredWork && hoveredWork.imageUrl ? hoveredWork : null;

  return (
    <div>
      {/* 1. Full-Viewport Editorial Gallery Hero (Dark Misty Victoria Harbour Lock-In) */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end bg-[#12161D] text-[#F5F3EE]"
      >
        {/* Atmospheric Drift + Scroll Parallax Wrapper */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: backdropY }}
          initial={shouldReduceMotion ? { scale: 1.02 } : { scale: 1.07 }}
          animate={{ scale: 1.02 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 2.0, ease: EDITORIAL_EASE }
          }
          className="absolute inset-0 h-full w-full pointer-events-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.heroBackdrop}
            alt={siteConfig.heroBackdropAlt[lang]}
            className={`h-full w-full object-cover object-center ${
              shouldReduceMotion ? "" : "animate-ken-burns-ambient"
            }`}
          />
        </motion.div>

        {/* Barely Perceptible Upper-Middle Drifting Mist Sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[55%] overflow-hidden pointer-events-none opacity-[0.08]"
        >
          <div
            className={`h-full w-[120%] -ml-[10%] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-2xl ${
              shouldReduceMotion ? "" : "animate-mist-drift"
            }`}
          />
        </div>

        {/* Lightweight Inline SVG Film Grain Overlay */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.035] mix-blend-overlay"
        >
          <filter id="editorial-hero-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#editorial-hero-grain)"
          />
        </svg>

        {/* Atmospheric Gradient Scrim — preserves serene sky while anchoring bottom editorial typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0E14]/45 via-[#0B0E14]/15 to-[#0B0E14]/82 pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { opacity: scrimOpacity }}
          className="absolute inset-0 bg-[#0B0E14] pointer-events-none"
        />

        {/* Bottom-Anchored Editorial Masthead */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 pt-32 pb-12 sm:pb-16">
          <div className="border-t border-white/20 pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-3">
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay: 0.3, ease: EDITORIAL_EASE }
                }
                className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5F3EE]/70"
              >
                {siteConfig.person.baseLocation[lang]}
              </motion.p>

              {/* Baseline Mask Entrance with Optically Balanced EN/CJK Lockup */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={
                    shouldReduceMotion ? false : { y: "105%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.95, delay: 0.42, ease: EDITORIAL_EASE }
                  }
                  className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-[-0.01em] text-[#F5F3EE] font-light"
                >
                  <span>Eddy Liu</span>
                  <span className="mx-3.5 opacity-45 font-light">·</span>
                  <span className="font-[family-name:var(--font-serif-zh)] text-[0.80em] font-light tracking-[0.12em] align-[0.03em]">
                    刘浩一
                  </span>
                </motion.h1>
              </div>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.85, delay: 0.62, ease: EDITORIAL_EASE }
              }
              className="lg:col-span-5 flex flex-col justify-end space-y-5"
            >
              <p className="max-w-md font-light text-[15px] leading-[1.75] text-[#F5F3EE]/85">
                {siteConfig.person.heroIntro[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-xs">
                <a
                  href="#index"
                  className="group inline-flex items-center gap-1.5 text-[#F5F3EE] border-b border-white/35 pb-0.5 hover:border-white transition-colors"
                >
                  <span>
                    {lang === "en" ? "Selected works" : "工作与研究索引"}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={
                      shouldReduceMotion ? undefined : { y: [0, 3, 0] }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 2.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                    className="inline-block transition-transform duration-300 group-hover:translate-y-1"
                  >
                    ↓
                  </motion.span>
                </a>
                <Link
                  href="/about"
                  className="editorial-link-underline text-[#F5F3EE]/80 hover:text-white transition-colors"
                >
                  {lang === "en" ? "About & CV" : "关于与履历"}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Two-Column Editorial Index */}
      <section
        id="index"
        className="mx-auto max-w-7xl px-6 sm:px-10 py-20 sm:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Rail (~30%): Intro + Currently + Conditional Image Preview */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            <div className="space-y-3">
              <h2 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {lang === "en" ? "Overview" : "研究与实践概览"}
              </h2>
              <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en"
                  ? "Primary documentation across public policy analysis, Bay Area and North American commercial fieldwork, and research software prototypes."
                  : "整理过往公共政策实证项目、旧金山湾区与北美市场田野记录以及个人研究工具原型。"}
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
                  {lang === "en" ? "Notes & Essays" : "随笔与阅读"}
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

            {/* Desktop Conditional Hover Preview: strictly shows hovered entry's OWN photo, zero cross-project fallback */}
            <div className="hidden lg:block border-t border-[var(--hairline)] pt-6 min-h-[160px]">
              <AnimatePresence mode="wait">
                {activePreview ? (
                  <motion.div
                    key={activePreview.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="space-y-2.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE8E0] dark:bg-[#1A1917]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activePreview.imageUrl}
                        alt={activePreview.title[lang]}
                        className="h-full w-full object-cover saturate-[0.9] contrast-[0.98]"
                      />
                    </div>
                    <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                      {activePreview.caption[lang]}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={hoveredWork ? hoveredWork.slug : "empty"}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]"
                  >
                    {hoveredWork
                      ? hoveredWork.caption[lang]
                      : lang === "en"
                        ? "Select any row on the right to read the full study or field dossier."
                        : "点击右侧任一条目查看完整实证记录与田野笔记。"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
                  onMouseLeave={() => setHoveredWork(null)}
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

            {/* Archive Navigation */}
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
                {lang === "en" ? "Lab" : "工具实验室"}
              </Link>
              <Link
                href="/notes"
                className="text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
              >
                {lang === "en" ? "Notes & Reading" : "随笔与阅读"}
              </Link>
            </div>

            {/* Quiet 3-Column Working Philosophy Strip */}
            <div className="mt-16 pt-10 border-t border-[var(--hairline)]">
              <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-5">
                {lang === "en" ? "How I Work" : "工作方法"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-[var(--hairline)] pt-6">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                    01 · {lang === "en" ? "Primary Verification" : "一手核验"}
                  </div>
                  <p className="text-xs leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                    {lang === "en"
                      ? "Reconciling secondary claims 1:1 against raw datasets, primary surveys, and financial disclosures."
                      : "将二手转述结论逐项回溯核对至原始数据集、一线问卷与真实财务披露。"}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                    02 · {lang === "en" ? "Ground-Level Fieldwork" : "实地田野"}
                  </div>
                  <p className="text-xs leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                    {lang === "en"
                      ? "Stepping outside desks into commercial districts, campuses, community gatherings, and supply chains across APAC and North America."
                      : "走出书斋，进入亚太与北美商圈门店、大学校园、社区集会及跨境供应链一线。"}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                    03 · {lang === "en" ? "Human-in-the-Loop Tooling" : "人机研判边界"}
                  </div>
                  <p className="text-xs leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
                    {lang === "en"
                      ? "Pairing automated open-source ingestion with spatial/relational mapping while reserving analytical judgment for the researcher."
                      : "用脚本与空间关系映射处理采集归档，将结构性事实与策略判断严格留给人类研究者。"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
