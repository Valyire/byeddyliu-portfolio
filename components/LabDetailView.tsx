"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import labData from "@/data/lab.json";
import type { BilingualText } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";
import { CaseLongFormBody, CaseMetadataBar } from "./EditorialCasePrimitives";

type LabArtifact = (typeof labData.artifacts)[number] & {
  divisionOfLabor?: {
    title: BilingualText;
    automated: {
      label: BilingualText;
      items: { en: string[]; zh: string[] };
    };
    human: {
      label: BilingualText;
      items: { en: string[]; zh: string[] };
    };
  };
};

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

      <CaseLongFormBody
        narrative={artifact.narrative}
        methodologySteps={artifact.methodologySteps}
        keyFindings={artifact.keyFindings}
        pullQuote={artifact.pullQuote}
        marginNotes={artifact.marginNotes}
        galleryImages={artifact.galleryImages}
        empiricalSlot={
          artifact.divisionOfLabor ? (
            <section className="border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60 p-6 sm:p-8 space-y-6">
              <h3 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                {artifact.divisionOfLabor.title[lang]}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[var(--hairline)] pt-6">
                <div className="space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6862] dark:text-[#9B968E]">
                    {artifact.divisionOfLabor.automated.label[lang]}
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                    {artifact.divisionOfLabor.automated.items[lang].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#161615] dark:text-[#EFECE6]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 md:border-l md:border-[var(--hairline)] md:pl-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66]">
                    {artifact.divisionOfLabor.human.label[lang]}
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#161615] dark:text-[#EFECE6]">
                    {artifact.divisionOfLabor.human.items[lang].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#7C2D36] dark:text-[#C05A66]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ) : undefined
        }
      />
    </PageFade>
  );
}
