"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import venturesData from "@/data/ventures.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";
import { CaseLongFormBody, CaseMetadataBar } from "./EditorialCasePrimitives";
import { DheAfricaLogisticsDiagram } from "./DheAfricaLogisticsDiagram";

type VentureProject = (typeof venturesData.projects)[number];

export function VentureDetailView({ project }: { project: VentureProject }) {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/ventures"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Ventures" : "返回商业实践总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {project.category[lang]}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {project.title[lang]}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {project.tagline[lang]}
        </p>
      </header>

      <CaseMetadataBar
        role={project.role}
        period={project.period}
        location={project.location}
        methods={project.methods}
        externalLinks={project.externalLinks}
        pdfUrl={project.pdfUrl}
      />

      {project.coverImage?.trim() && (
        <ParallaxPhotoBand
          src={project.coverImage}
          alt={project.title[lang]}
          imgClassName="saturate-[0.9] contrast-[0.98]"
        />
      )}

      {/* Key Milestones Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] mb-14">
        {project.highlights.map((h, i) => (
          <div key={i} className="py-5 sm:px-6 first:pl-0">
            <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
              {h.value}
            </div>
            <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
              {h.label[lang]}
            </div>
          </div>
        ))}
      </div>

      {project.slug === "dheafrica" && <DheAfricaLogisticsDiagram />}

      <CaseLongFormBody
        narrative={project.narrative}
        methodologySteps={project.methodologySteps}
        keyFindings={project.keyFindings}
        pullQuote={project.pullQuote}
        marginNotes={project.marginNotes}
        galleryImages={project.galleryImages}
      />
    </PageFade>
  );
}
