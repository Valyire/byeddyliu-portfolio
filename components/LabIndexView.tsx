"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import labData from "@/data/lab.json";
import { useLanguage } from "./LanguageProvider";
import { EDITORIAL_EASE, PageFade } from "./EditorialMotion";

type LabArtifact = (typeof labData.artifacts)[number];

export function LabIndexView() {
  const { lang } = useLanguage();
  const { overview, artifacts } = labData;
  const [hovered, setHovered] = useState<LabArtifact | null>(null);
  const preview = hovered ?? artifacts[0];

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Column: Overview + Desktop Hover Preview */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-3">
            <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
              {overview.eyebrow[lang]}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12]">
              {overview.title[lang]}
            </h1>
            <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
              {overview.subtitle[lang]}
            </p>
          </div>

          {preview && (
            <div className="hidden lg:block border-t border-[var(--hairline)] pt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={preview.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="space-y-2.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={preview.coverImage}
                      alt={preview.title[lang]}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                    {preview.kind[lang]} · {preview.period}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </aside>

        {/* Right Column: Hairline Index Rows */}
        <div className="lg:col-span-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {artifacts.map((item) => (
            <Link
              key={item.slug}
              href={`/lab/${item.slug}`}
              onMouseEnter={() => setHovered(item)}
              onFocus={() => setHovered(item)}
              className="group block py-8 px-2 -mx-2 hover:bg-[#ECE8E0]/35 dark:hover:bg-[#1A1917]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                  {item.title[lang]}
                </h2>
                <span className="text-xs text-[#6B6862] dark:text-[#9B968E] shrink-0">
                  {item.kind[lang]} · {item.period}
                </span>
              </div>
              <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {item.tagline[lang]}
              </p>
              <div className="mt-3 text-xs text-[#6B6862]/80 dark:text-[#9B968E]/80">
                {item.stack.join(" · ")}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageFade>
  );
}
