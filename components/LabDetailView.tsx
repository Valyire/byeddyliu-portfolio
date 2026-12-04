"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import labData from "@/data/lab.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";

type LabArtifact = (typeof labData.artifacts)[number];

export function LabDetailView({ artifact }: { artifact: LabArtifact }) {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="pb-8 border-b border-[var(--hairline)] mb-12">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Lab" : "返回数字实验室"}</span>
        </Link>
      </div>

      <header className="mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {artifact.index} · {artifact.kind[lang]}
        </div>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-5">
          {artifact.title[lang]}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#6B6862] dark:text-[#9B968E] mb-6">
          {artifact.tagline[lang]}
        </p>

        <div className="flex flex-wrap gap-2">
          {artifact.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <ParallaxPhotoBand src={artifact.coverImage} alt={artifact.title[lang]} />

      <div className="space-y-12">
        {artifact.sections.map((sec, idx) => (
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
