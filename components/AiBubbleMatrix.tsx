"use client";

import React, { useState } from "react";
import type { BilingualText } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

interface AiBubbleMatrixProps {
  title: BilingualText;
  total: number;
  sustainableCount: number;
  vcDrivenCount: number;
  sustainableLabel: BilingualText;
  sustainableCaption: BilingualText;
  vcLabel: BilingualText;
  vcCaption: BilingualText;
}

export function AiBubbleMatrix({
  title,
  total,
  sustainableCount,
  vcDrivenCount,
  sustainableLabel,
  sustainableCaption,
  vcLabel,
  vcCaption,
}: AiBubbleMatrixProps) {
  const { lang } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<"all" | "sustainable" | "vc">(
    "all"
  );

  const dots = Array.from({ length: total }, (_, idx) =>
    idx < sustainableCount ? "sustainable" : "vc"
  );

  const activeCaption =
    activeGroup === "sustainable"
      ? sustainableCaption[lang]
      : activeGroup === "vc"
        ? vcCaption[lang]
        : lang === "en"
          ? `${sustainableCount} self-sustaining vs. ${vcDrivenCount} externally funded out of ${total} Bay Area AI startups interviewed across 9 industries.`
          : `在横跨 9 个行业的 ${total} 家湾区受访 AI 初创公司中，仅 ${sustainableCount} 家实现可持续经营现金流，其余 ${vcDrivenCount} 家高度依赖外部资本输血。`;

  return (
    <figure className="my-10 border-y border-[var(--hairline)] py-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <figcaption className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
          {title[lang]}
        </figcaption>
        <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
          n = {total} · 9 industries
        </span>
      </div>

      {/* Interactive Legend Controls */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-xs">
        <button
          type="button"
          onMouseEnter={() => setActiveGroup("sustainable")}
          onMouseLeave={() => setActiveGroup("all")}
          onClick={() =>
            setActiveGroup((prev) =>
              prev === "sustainable" ? "all" : "sustainable"
            )
          }
          className={`inline-flex items-center gap-2 transition-opacity cursor-pointer ${
            activeGroup === "vc" ? "opacity-40" : "opacity-100"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-3 w-3 rounded-full bg-[#7C2D36] dark:bg-[#C05A66]"
          />
          <span className="text-[#161615] dark:text-[#EFECE6] font-medium">
            {sustainableLabel[lang]}
          </span>
        </button>

        <button
          type="button"
          onMouseEnter={() => setActiveGroup("vc")}
          onMouseLeave={() => setActiveGroup("all")}
          onClick={() =>
            setActiveGroup((prev) => (prev === "vc" ? "all" : "vc"))
          }
          className={`inline-flex items-center gap-2 transition-opacity cursor-pointer ${
            activeGroup === "sustainable" ? "opacity-40" : "opacity-100"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-3 w-3 rounded-full bg-[#D6D1C7] dark:bg-[#494640]"
          />
          <span className="text-[#6B6862] dark:text-[#9B968E]">
            {vcLabel[lang]}
          </span>
        </button>
      </div>

      {/* Minimalist 41-Unit Horizontal Dot Matrix */}
      <div
        role="img"
        aria-label={activeCaption}
        onMouseLeave={() => setActiveGroup("all")}
        className="flex flex-wrap gap-2 sm:gap-2.5 max-w-[36rem]"
      >
        {dots.map((group, idx) => {
          const isSustainable = group === "sustainable";
          const dimmed =
            activeGroup !== "all" && activeGroup !== group;
          return (
            <button
              key={idx}
              type="button"
              onMouseEnter={() =>
                setActiveGroup(isSustainable ? "sustainable" : "vc")
              }
              onFocus={() =>
                setActiveGroup(isSustainable ? "sustainable" : "vc")
              }
              aria-label={
                isSustainable ? sustainableCaption[lang] : vcCaption[lang]
              }
              className={`h-4 w-4 sm:h-[18px] sm:w-[18px] rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#7C2D36] ${
                isSustainable
                  ? "bg-[#7C2D36] dark:bg-[#C05A66]"
                  : "bg-[#D6D1C7] dark:bg-[#494640]"
              } ${dimmed ? "opacity-25 scale-95" : "opacity-100 scale-100"}`}
            />
          );
        })}
      </div>

      {/* Single-line Contextual Caption */}
      <p className="mt-5 text-xs sm:text-[13px] leading-relaxed text-[#6B6862] dark:text-[#9B968E] min-h-[1.5rem]">
        {activeCaption}
      </p>
    </figure>
  );
}
