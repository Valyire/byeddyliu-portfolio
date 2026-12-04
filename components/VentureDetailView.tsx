"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import venturesData from "@/data/ventures.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";

type VentureProject = (typeof venturesData.projects)[number];

export function VentureDetailView({ project }: { project: VentureProject }) {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/ventures"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Ventures" : "返回商业实践总览"}</span>
        </Link>
      </div>

      <header className="mb-12">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          <span>{project.category[lang]}</span>
          <span>·</span>
          <span>{project.period}</span>
          <span>·</span>
          <span>{project.location[lang]}</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-5">
          {project.title[lang]}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
          {project.tagline[lang]}
        </p>
      </header>

      <ParallaxPhotoBand src={project.coverImage} alt={project.title[lang]} />

      {/* Calm Architectural Milestones Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] mb-16">
        {project.highlights.map((h, i) => (
          <div key={i} className="py-6 sm:px-6 first:pl-0">
            <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
              {h.value}
            </div>
            <div className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
              {h.label[lang]}
            </div>
          </div>
        ))}
      </div>

      {/* Narrative Sections */}
      <div className="space-y-12">
        {project.sections.map((sec, idx) => (
          <section
            key={idx}
            className="pb-10 border-b border-[var(--hairline)] last:border-b-0"
          >
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-4">
              {sec.heading[lang]}
            </h2>
            <p className="text-sm sm:text-base leading-8 text-[#161615]/85 dark:text-[#EFECE6]/85">
              {sec.body[lang]}
            </p>
          </section>
        ))}
      </div>
    </PageFade>
  );
}
