"use client";

import React from "react";
import Link from "next/link";
import venturesData from "@/data/ventures.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function VenturesIndexView() {
  const { lang } = useLanguage();
  const { overview, projects } = venturesData;

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-14 border-b border-[var(--hairline)] mb-12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
            {overview.eyebrow[lang]}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12]">
            {overview.title[lang]}
          </h1>
          <p className="max-w-2xl text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
            {overview.subtitle[lang]}
          </p>
          {overview.operatingThesis && (
            <div className="pt-4 border-t border-[var(--hairline)] max-w-2xl space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
                {overview.operatingThesis.label[lang]}
              </div>
              <p className="text-[14px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                {overview.operatingThesis.body[lang]}
              </p>
            </div>
          )}
        </div>

        {overview.coverImage && (
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] max-w-sm lg:ml-auto w-full overflow-hidden bg-[#ECE8E0] dark:bg-[#1A1917]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={overview.coverImage}
                alt={overview.title[lang]}
                className="h-full w-full object-cover saturate-[0.94] contrast-[0.98]"
              />
            </div>
          </div>
        )}
      </header>

      <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
        {projects.map((project) => {
          const hasImage = Boolean(project.coverImage?.trim());

          return (
            <article
              key={project.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start py-12"
            >
              {hasImage && (
                <div className="lg:col-span-5">
                  <Link
                    href={`/ventures/${project.slug}`}
                    className="group block aspect-[4/3] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImage}
                      alt={project.title[lang]}
                      className="h-full w-full object-cover saturate-[0.88] contrast-[0.98] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </Link>
                </div>
              )}

              <div
                className={`${hasImage ? "lg:col-span-7" : "lg:col-span-12 max-w-3xl"} space-y-4`}
              >
                <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                  <span className="text-[#7C2D36] dark:text-[#C05A66]">
                    {project.category[lang]}
                  </span>
                  <span className="mx-2">·</span>
                  <span>{project.location[lang]}</span>
                  <span className="mx-2">·</span>
                  <span>{project.period}</span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
                  <Link
                    href={`/ventures/${project.slug}`}
                    className="hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
                  >
                    {project.title[lang]}
                  </Link>
                </h2>

                <p className="max-w-[65ch] text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                  {project.tagline[lang]}
                </p>

                <div className="pt-1">
                  <Link
                    href={`/ventures/${project.slug}`}
                    className="text-xs text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66] transition-colors"
                  >
                    {lang === "en" ? "Read case study →" : "阅读完整记录 →"}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </PageFade>
  );
}
