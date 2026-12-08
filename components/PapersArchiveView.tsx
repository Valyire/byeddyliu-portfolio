"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";
import researchData from "@/data/research.json";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

interface DigestSection {
  index: string;
  title: { en: string; zh: string };
  body: { en: string; zh: string };
}

export function PapersArchiveView() {
  const { lang } = useLanguage();
  const { empiricalStudies } = researchData;
  const [openDigests, setOpenDigests] = useState<Record<string, boolean>>({});

  const toggleDigest = (id: string) => {
    setOpenDigests((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Research" : "返回研究总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-12">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en" ? "Empirical Archive" : "实证研究与政策档案"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Empirical Papers & Policy Monographs"
            : "实证专论与政策研究档案"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Structured empirical research across compressed modernization, fast-fashion ESG framing, California Bay-Delta habitat governance, and maritime industrial capacity."
            : "收录中国中产阶层调查、CSA 快时尚 ESG 媒介分析、加州 Bay-Delta 栖息地治理以及海军工业产能约束四项实证研究。"}
        </p>
      </header>

      <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
        {empiricalStudies.map((study, idx) => (
          <article
            key={study.id}
            className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-4 space-y-2 lg:sticky lg:top-24">
              <div className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                0{idx + 1} · {study.year}
              </div>
              <div className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                {study.venue[lang]}
              </div>
              {study.slug && (
                <div className="pt-2">
                  <Link
                    href={`/research/${study.slug}`}
                    className="text-xs text-[#161615] dark:text-[#EFECE6] underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-[#7C2D36] dark:hover:decoration-[#C05A66]"
                  >
                    {lang === "en" ? "Open full case page →" : "阅读完整专页 →"}
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-8 space-y-6 max-w-[68ch]">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] leading-snug">
                {study.title[lang]}
              </h2>

              <dl className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <dt className="sm:col-span-3 font-mono text-[11px] uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] pt-0.5">
                    {lang === "en" ? "Question" : "研究问题"}
                  </dt>
                  <dd className="sm:col-span-9 text-[15px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                    {study.question[lang]}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <dt className="sm:col-span-3 font-mono text-[11px] uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] pt-0.5">
                    {lang === "en" ? "Method & Evidence" : "方法与实证"}
                  </dt>
                  <dd className="sm:col-span-9 text-[15px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                    {study.methodEvidence[lang]}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <dt className="sm:col-span-3 font-mono text-[11px] uppercase tracking-wider text-[#7C2D36] dark:text-[#C05A66] pt-0.5">
                    {lang === "en" ? "Key Finding" : "核心发现"}
                  </dt>
                  <dd className="sm:col-span-9 text-[15px] leading-[1.75] text-[#161615] dark:text-[#EFECE6]">
                    {study.keyFinding[lang]}
                  </dd>
                </div>
              </dl>

              {study.image && study.image.trim() !== "" && (
                <figure className="border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.image}
                    alt={study.imageCaption[lang] || study.title[lang]}
                    className="w-full h-auto block"
                  />
                  {study.imageCaption[lang] && (
                    <figcaption className="border-t border-[var(--hairline)] px-4 py-3 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                      {study.imageCaption[lang]}
                    </figcaption>
                  )}
                </figure>
              )}

              {"extendedDigest" in study &&
                Array.isArray(study.extendedDigest) &&
                study.extendedDigest.length > 0 && (
                  <div className="border border-[var(--hairline)] bg-[#ECE8E0]/30 dark:bg-[#1A1917]/50">
                    <button
                      type="button"
                      onClick={() => toggleDigest(study.id)}
                      aria-expanded={Boolean(openDigests[study.id])}
                      className="w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left text-xs font-medium text-[#161615] dark:text-[#EFECE6] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors cursor-pointer"
                    >
                      <span>
                        {openDigests[study.id]
                          ? lang === "en"
                            ? "Hide Reading Digest (4 Sections)"
                            : "收起精读摘要（四节实证详述）"
                          : lang === "en"
                          ? "Extended Reading Digest (4 Sections)"
                          : "展开精读摘要（四节实证详述）"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          openDigests[study.id] ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openDigests[study.id] && (
                      <div className="border-t border-[var(--hairline)] divide-y divide-[var(--hairline)] px-5">
                        {(study.extendedDigest as DigestSection[]).map((sec) => (
                          <div key={sec.index} className="py-5 space-y-1.5">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                                {sec.index}
                              </span>
                              <h3 className="font-editorial text-lg text-[#161615] dark:text-[#EFECE6]">
                                {sec.title[lang]}
                              </h3>
                            </div>
                            <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                              {sec.body[lang]}
                            </p>
                          </div>
                        ))}
                        {"bibliography" in study &&
                          Array.isArray(study.bibliography) &&
                          study.bibliography.length > 0 && (
                            <div className="py-5 space-y-2">
                              <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                                {lang === "en" ? "Selected Bibliography" : "主要参考文献"}
                              </div>
                              <ul className="space-y-1.5 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                                {(study.bibliography as string[]).map((ref, bIdx) => (
                                  <li key={bIdx} className="pl-3 -indent-3">
                                    {ref}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                )}
            </div>
          </article>
        ))}
      </div>
    </PageFade>
  );
}
