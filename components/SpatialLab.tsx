"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Map,
  FileText,
  Layers,
  ExternalLink,
  CheckCircle2,
  Compass,
  Filter,
} from "lucide-react";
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
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Header */}
      <div className="mb-10 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-500 mb-2">
          {sectionMeta.eyebrow[lang]}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
          {sectionMeta.title[lang]}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          {sectionMeta.subtitle[lang]}
        </p>
      </div>

      {/* Featured GIS + Capitol Hill Policy Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
        {/* Left: 3-Part ArcGIS StoryMap Showcase */}
        <div className="lg:col-span-7 glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <Map className="h-3.5 w-3.5" />
                {featuredGis.institution[lang]}
              </span>
              {hasEmbedUrl && (
                <button
                  type="button"
                  onClick={() => setShowFallbackNotes((prev) => !prev)}
                  className="text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white underline cursor-pointer"
                >
                  {showFallbackNotes
                    ? lang === "en"
                      ? "Show Live Embed"
                      : "显示交互地图"
                    : lang === "en"
                      ? "Inspect Chapters"
                      : "查看三部曲章节"}
                </button>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
              {featuredGis.title[lang]}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
              {featuredGis.subtitle[lang]}
            </p>
          </div>

          {hasEmbedUrl && !showFallbackNotes ? (
            <div className="space-y-3">
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950">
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
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E11D48] hover:underline"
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
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-5 relative overflow-hidden">
              {/* Stylized Geospatial Grid Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 75% 25%, #10B981 0%, transparent 45%), radial-gradient(circle at 20% 80%, #E11D48 0%, transparent 40%)",
                }}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                    <Compass className="h-4 w-4 animate-spin [animation-duration:18s]" />
                    <span>ESRI ARCGIS STORYMAPS · 3-PART ARCHITECTURE</span>
                  </div>
                  <span className="rounded border border-slate-700 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    {lang === "en"
                      ? "Bind ARCGIS_EMBED_URL in config/site.ts"
                      : "在 config/site.ts 填入 ARCGIS_EMBED_URL 即可实时嵌入"}
                  </span>
                </div>

                {/* Chapter Tabs */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {featuredGis.chapters.map((ch, idx) => {
                    const active = idx === activeChapterIdx;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterIdx(idx)}
                        className={`rounded-lg border px-3 py-2 text-left transition-all cursor-pointer ${
                          active
                            ? "border-emerald-400 bg-emerald-500/15 text-white"
                            : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                        }`}
                      >
                        <div className="font-mono text-[10px] font-bold text-emerald-400">
                          {ch.code}
                        </div>
                        <div className="text-xs font-semibold truncate">
                          {ch.title[lang].replace(/^第[一二三]部分：/, "")}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Chapter Preview */}
                <div className="rounded-lg border border-slate-800 bg-slate-900/85 p-4">
                  <h4 className="text-sm font-bold text-white mb-1.5">
                    {activeChapter.title[lang]}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-300 mb-3">
                    {activeChapter.focus[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeChapter.layers.map((layer) => (
                      <span
                        key={layer}
                        className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        <Layers className="h-3 w-3 text-emerald-400" />
                        {layer}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: 1-Page Capitol Hill Policy Brief */}
        <div className="lg:col-span-5 glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400 mb-4">
              <FileText className="h-3.5 w-3.5" />
              <span>{featuredGis.policyBrief.badge[lang]}</span>
            </div>

            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white leading-snug mb-2">
              {featuredGis.policyBrief.title[lang]}
            </h3>

            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-5">
              {lang === "en" ? "Target Audience: " : "目标受众："}
              <span className="text-slate-700 dark:text-slate-200">
                {featuredGis.policyBrief.audience[lang]}
              </span>
            </p>

            <div className="space-y-3 mb-6">
              {featuredGis.policyBrief.keyFindings[lang].map((finding, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 p-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {finding}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-800">
            {featuredGis.policyBrief.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Filterable Intelligence & Policy Mandates */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#E11D48]" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {lang === "en"
                ? "Field Intelligence & Policy Mandates"
                : "一线产业尽调与政策研究项目库"}
            </h3>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#E11D48] text-white shadow-xs"
                      : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredMandates.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="glass-panel flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-slate-400 dark:hover:border-slate-600 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      {lang === "zh" ? item.categoryZh : item.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.region[lang]} · {item.year}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-2">
                    {item.title[lang]}
                  </h4>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                    {item.summary[lang]}
                  </p>
                </div>

                <div>
                  <div className="rounded-lg bg-slate-100/80 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 mb-3">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {lang === "en" ? "Outcome: " : "交付成果："}
                    </span>
                    {item.outcome[lang]}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.methodology[lang].map((m) => (
                      <span
                        key={m}
                        className="rounded border border-slate-200 dark:border-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
