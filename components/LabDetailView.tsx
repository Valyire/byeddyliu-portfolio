"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import labData from "@/data/lab.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";
import { CaseLongFormBody, CaseMetadataBar } from "./EditorialCasePrimitives";

type LabArtifact = (typeof labData.artifacts)[number];

export function LabDetailView({ artifact }: { artifact: LabArtifact }) {
  const { lang } = useLanguage();

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Lab" : "返回数字实验室"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {artifact.kind[lang]}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {artifact.title[lang]}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {artifact.tagline[lang]}
        </p>
      </header>

      <CaseMetadataBar
        role={artifact.role}
        period={artifact.period}
        location={artifact.location}
        methods={{ en: artifact.stack, zh: artifact.stack }}
        externalLinks={artifact.externalLinks}
        pdfUrl={artifact.pdfUrl}
      />

      <ParallaxPhotoBand src={artifact.coverImage} alt={artifact.title[lang]} />

      <CaseLongFormBody
        narrative={artifact.narrative}
        methodologySteps={artifact.methodologySteps}
        keyFindings={artifact.keyFindings}
        pullQuote={artifact.pullQuote}
        marginNotes={artifact.marginNotes}
        galleryImages={artifact.galleryImages}
      />
    </PageFade>
  );
}
