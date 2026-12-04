"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import labData from "@/data/lab.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function LabIndexView() {
  const { lang } = useLanguage();
  const { overview, artifacts } = labData;

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <header className="max-w-3xl pb-12 border-b border-[var(--hairline)] mb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {overview.eyebrow[lang]}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
          {overview.title[lang]}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
          {overview.subtitle[lang]}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {artifacts.map((item) => (
          <Link
            key={item.slug}
            href={`/lab/${item.slug}`}
            className="group flex flex-col justify-between border-b border-[var(--hairline)] pb-10"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917] mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.coverImage}
                  alt={item.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7C2D36] dark:text-[#C05A66] mb-2">
                {item.index} · {item.kind[lang]}
              </div>

              <h2 className="font-editorial text-3xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors mb-3">
                {item.title[lang]}
              </h2>

              <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E] mb-6">
                {item.tagline[lang]}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
              <span>{lang === "en" ? "Explore Artifact" : "查看构建详情"}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </PageFade>
  );
}
