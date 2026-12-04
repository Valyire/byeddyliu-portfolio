"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Compass, Layers } from "lucide-react";
import researchData from "@/data/research.json";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function SpatialLab() {
  const { lang } = useLanguage();
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFallbackNotes, setShowFallbackNotes] = useState(false);

  const { sectionMeta, featuredGis, categories, mandates } = researchData;
  const activeChapter =
    featuredGis.chapters[activeChapterIdx] || featuredGis.chapters[0];
  const hasEmbedUrl = Boolean(siteConfig.arcgisEmbedUrl?.trim());

  const filteredMandates =
    selectedCategory === "All"
      ? mandates
      : mandates.filter((m) => m.category === selectedCategory);

  return (
    <section
      id="spatial"
      className="mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-10"
    >
      {/* Header */}
      <div className="max-w-3xl pb-12 border-b border-[var(--hairline)] mb-14">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          <span>03 /</span>
          <span>{sectionMeta.eyebrow[lang]}</span>
        </div>
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] mb-3">
          {sectionMeta.title[lang]}
        </h2>
        <p className="text-sm sm:text-base text-[#6B6862] dark:text-[#9B968E]">
          {sectionMeta.subtitle[lang]}
        </p>
      </div>

      {/* Museum-Exhibit GIS + Broadsheet Capitol Hill Policy Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-20 border-b border-[var(--hairline)] mb-16">
        {/* Left: 3-Part ArcGIS StoryMap Exhibit */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66]">
              {featuredGis.institution[lang]}
            </span>
            {hasEmbedUrl && (
              <button
                type="button"
                onClick={() => setShowFallbackNotes((prev) => !prev)}
                className="font-mono text-xs text-[#6B6862] hover:text-[#161615] dark:hover:text-[#EFECE6] underline cursor-pointer"
              >
                {showFallbackNotes
                  ? lang === "en"
                    ? "View Live Embed"
                    : "显示交互地图"
                  : lang === "en"
                    ? "Inspect Chapters"
                    : "查看章节说明"}
              </button>
            )}
          </div>

          <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {featuredGis.title[lang]}
          </h3>
          <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {featuredGis.subtitle[lang]}
          </p>

          {hasEmbedUrl && !showFallbackNotes ? (
            <div className="space-y-3">
              <div className="aspect-video w-full overflow-hidden border border-[var(--hairline)] bg-[#161615]">
                <iframe
                  src={siteConfig.arcgisEmbedUrl}
                  title={featuredGis.title[lang]}
                  className="h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="flex justify-end">
                <a
                  href={siteConfig.arcgisEmbedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] hover:underline"
                >
                  <span>
                    {lang === "en"
                      ? "Open Fullscreen StoryMap"
                      : "全屏打开 ArcGIS StoryMap"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="border border-[var(--hairline)] bg-[#161615] text-[#EFECE6] p-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 80% 20%, #7C2D36 0%, transparent 50%)",
                }}
              />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#EFECE6]/75">
                    <Compass className="h-3.5 w-3.5 text-[#C05A66]" />
                    <span>ESRI ARCGIS STORYMAPS · 3-PART EDITION</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#EFECE6]/50">
                    {lang === "en"
                      ? "Bind ARCGIS_EMBED_URL in config/site.ts"
                      : "在 config/site.ts 配置 ARCGIS_EMBED_URL"}
                  </span>
                </div>

                {/* Chapter Tabs */}
                <div className="grid grid-cols-3 border border-white/15 divide-x divide-white/15 mb-5">
                  {featuredGis.chapters.map((ch, idx) => {
                    const active = idx === activeChapterIdx;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterIdx(idx)}
                        className={`p-3 text-left transition-colors cursor-pointer ${
                          active
                            ? "bg-[#EFECE6] text-[#111110]"
                            : "bg-transparent text-[#EFECE6]/70 hover:text-white"
                        }`}
                      >
                        <div className="font-mono text-[10px] font-medium opacity-75">
                          {ch.code}
                        </div>
                        <div className="text-xs font-medium truncate">
                          {ch.title[lang].replace(/^第[一二三]部分：/, "")}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Chapter */}
                <div className="border-t border-white/15 pt-4">
                  <h4 className="font-editorial text-xl text-white mb-2">
                    {activeChapter.title[lang]}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#EFECE6]/80 mb-4">
                    {activeChapter.focus[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeChapter.layers.map((layer) => (
                      <span
                        key={layer}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#EFECE6]/80"
                      >
                        <Layers className="h-2.5 w-2.5 text-[#C05A66]" />
                        {layer}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: 1-Page Capitol Hill Policy Brief Column */}
        <div className="lg:col-span-5 lg:border-l lg:border-[var(--hairline)] lg:pl-10 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6862] dark:text-[#9B968E] mb-3">
              {featuredGis.policyBrief.badge[lang]}
            </div>

            <h3 className="font-editorial text-3xl text-[#161615] dark:text-[#EFECE6] leading-tight mb-3">
              {featuredGis.policyBrief.title[lang]}
            </h3>

            <p className="text-xs text-[#6B6862] dark:text-[#9B968E] pb-5 border-b border-[var(--hairline)] mb-5">
              {lang === "en" ? "Audience: " : "目标受众："}
              <span className="text-[#161615] dark:text-[#EFECE6]">
                {featuredGis.policyBrief.audience[lang]}
              </span>
            </p>

            <ol className="space-y-4 mb-8">
              {featuredGis.policyBrief.keyFindings[lang].map((finding, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-[#161615] dark:text-[#EFECE6]/90"
                >
                  <span className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66] mt-0.5 shrink-0">
                    0{i + 1}
                  </span>
                  <span>{finding}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--hairline)]">
            {featuredGis.policyBrief.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[10px] text-[#6B6862] dark:text-[#9B968E]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Filterable Intelligence & Policy Mandates Catalogue */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h3 className="font-editorial text-3xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en"
              ? "Field Intelligence & Policy Mandates"
              : "一线产业尽调与政策研究档案"}
          </h3>

          <div className="flex flex-wrap gap-4 border-b border-[var(--hairline)] pb-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`pb-2 text-xs font-medium border-b-2 -mb-[5px] transition-colors cursor-pointer ${
                    active
                      ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6]"
                      : "border-transparent text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]"
        >
          <AnimatePresence mode="popLayout">
            {filteredMandates.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66]">
                    {String(idx + 1).padStart(2, "0")} ·{" "}
                    {lang === "zh" ? item.categoryZh : item.category}
                  </div>
                  <div className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                    {item.region[lang]} · {item.year}
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h4 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6] leading-snug">
                    {item.title[lang]}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                    {item.summary[lang]}
                  </p>
                  <p className="text-xs text-[#161615] dark:text-[#EFECE6] pt-1">
                    <span className="font-mono uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] mr-2">
                      {lang === "en" ? "Outcome:" : "交付:"}
                    </span>
                    {item.outcome[lang]}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
                  {item.methodology[lang].map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[10px] text-[#6B6862] dark:text-[#9B968E]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
