"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import venturesData from "@/data/ventures.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function VenturesIndexView() {
  const { lang } = useLanguage();
  const { overview, projects } = venturesData;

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

      <div className="space-y-20">
        {projects.map((project, idx) => (
          <article
            key={project.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-20 border-b border-[var(--hairline)] last:border-b-0"
          >
            <div
              className={`lg:col-span-6 ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Link
                href={`/ventures/${project.slug}`}
                className="group block aspect-[16/10] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.coverImage}
                  alt={project.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
            </div>

            <div
              className={`lg:col-span-6 space-y-4 ${
                idx % 2 === 1 ? "lg:order-1" : ""
              }`}
            >
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7C2D36] dark:text-[#C05A66]">
                <span>{project.index}</span>
                <span>·</span>
                <span>{project.category[lang]}</span>
                <span>·</span>
                <span className="text-[#6B6862] dark:text-[#9B968E]">
                  {project.location[lang]}
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6]">
                {project.title[lang]}
              </h2>

              <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {project.tagline[lang]}
              </p>

              <div className="pt-2">
                <Link
                  href={`/ventures/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#161615] dark:border-[#EFECE6] px-5 py-2.5 text-xs font-medium hover:bg-[#161615] hover:text-[#F5F3EE] dark:hover:bg-[#EFECE6] dark:hover:text-[#111110] transition-colors"
                >
                  <span>
                    {lang === "en" ? "Read Narrative" : "查看项目详情"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageFade>
  );
}
