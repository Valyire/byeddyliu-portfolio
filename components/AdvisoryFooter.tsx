"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Linkedin, FileDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PhoneReveal } from "./PhoneReveal";

export function AdvisoryFooter() {
  const { lang, openContactModal } = useLanguage();

  return (
    <footer
      id="advisory"
      className="bg-[#F5F3EE] dark:bg-[#111110] text-[#161615] dark:text-[#EFECE6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-10">
        {/* Dual-Track Advisory Matrix Header */}
        <div className="max-w-2xl pb-12 border-b border-[var(--hairline)] mb-12">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
            <span>05 /</span>
            <span>
              {lang === "en" ? "DUAL-TRACK ENGAGEMENT MATRIX" : "双轨合作矩阵"}
            </span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] mb-3">
            {lang === "en"
              ? "Executive Leadership & Independent Advisory"
              : "全职核心岗位 & 独立商业顾问合作通道"}
          </h2>
          <p className="text-sm sm:text-base text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Available for immediate Hong Kong onboarding (TTPS approved) or scoped global strategic mandates."
              : "持有香港高才通签证可 1 周内到岗，亦接受全球范围内的跨境 GTM、尽调及 ArcGIS 数据叙事项目委托。"}
          </p>
        </div>

        {/* Hairline 2-Column Track Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--hairline)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--hairline)] mb-16">
          {siteConfig.advisoryTracks.map((track, idx) => {
            const isPrimary = track.accent === "crimson";
            return (
              <div
                key={track.id}
                className={`flex flex-col justify-between py-10 ${
                  idx === 0 ? "lg:pr-12" : "lg:pl-12"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#7C2D36] dark:text-[#C05A66]">
                      {track.code}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                      {track.badge[lang]}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-2">
                    {track.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B6862] dark:text-[#9B968E] mb-6">
                    {track.subtitle[lang]}
                  </p>

                  <ul className="space-y-3 mb-9">
                    {track.highlights[lang].map((item, i) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#161615]/85 dark:text-[#EFECE6]/85"
                      >
                        <span className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66] mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => openContactModal(track.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                      isPrimary
                        ? "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110] hover:bg-[#7C2D36] dark:hover:bg-[#C05A66] dark:hover:text-white"
                        : "border border-[#161615] dark:border-[#EFECE6] text-[#161615] dark:text-[#EFECE6] hover:bg-[#161615] hover:text-[#F5F3EE] dark:hover:bg-[#EFECE6] dark:hover:text-[#111110]"
                    }`}
                  >
                    <span>{track.cta[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Meta & Correspondence */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-editorial text-xl text-[#161615] dark:text-[#EFECE6]">
                {siteConfig.person.brandDisplay}
              </span>
              <span className="font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
                · {siteConfig.person.availabilityBadge[lang]}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${siteConfig.contacts.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1.5 text-xs font-mono text-[#161615] dark:text-[#EFECE6] hover:border-[#7C2D36] dark:hover:border-[#C05A66]"
              >
                <Mail className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66]" />
                {siteConfig.contacts.email}
              </a>
              <a
                href={`mailto:${siteConfig.contacts.secondaryEmail}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1.5 text-xs font-mono text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
              >
                <Mail className="h-3 w-3" />
                {siteConfig.contacts.secondaryEmail}
              </a>
              <a
                href={siteConfig.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1.5 text-xs font-mono text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
              >
                <Linkedin className="h-3 w-3" />
                {siteConfig.contacts.linkedinLabel}
              </a>
              <PhoneReveal
                label={siteConfig.contacts.phones.cn.label}
                parts={siteConfig.contacts.phones.cn.parts}
                compact
              />
              <PhoneReveal
                label={siteConfig.contacts.phones.us.label}
                parts={siteConfig.contacts.phones.us.parts}
                compact
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
            <a
              href={siteConfig.downloads.cvEnUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
            >
              <FileDown className="h-3 w-3" />
              CV (EN)
            </a>
            <a
              href={siteConfig.downloads.cvZhUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
            >
              <FileDown className="h-3 w-3" />
              中文简历
            </a>
            <Link
              href="/dispatch"
              className="hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
            >
              {lang === "en" ? "Dispatch" : "深度洞察"}
            </Link>
            <span>© 2026 {siteConfig.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
