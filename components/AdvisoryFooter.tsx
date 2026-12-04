"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Linkedin,
  FileDown,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PhoneReveal } from "./PhoneReveal";

export function AdvisoryFooter() {
  const { lang, openContactModal } = useLanguage();

  return (
    <footer
      id="advisory"
      className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        {/* Dual-Track Advisory Matrix */}
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E11D48] mb-2">
            {lang === "en" ? "DUAL-TRACK ENGAGEMENT MATRIX" : "双轨合作矩阵"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            {lang === "en"
              ? "Executive Leadership & Independent Advisory"
              : "全职核心岗位 & 独立商业顾问合作通道"}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {lang === "en"
              ? "Available for immediate Hong Kong onboarding (TTPS approved) or scoped global strategic mandates."
              : "持有香港高才通签证可 1 周内到岗，亦接受全球范围内的跨境 GTM、尽调及 ArcGIS 数据叙事项目委托。"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {siteConfig.advisoryTracks.map((track) => {
            const isCrimson = track.accent === "crimson";
            return (
              <div
                key={track.id}
                className={`glass-panel flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  isCrimson
                    ? "border-rose-500/30 hover:border-rose-500/60"
                    : "border-amber-500/30 hover:border-amber-500/60"
                } transition-colors`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded ${
                        isCrimson
                          ? "bg-[#E11D48] text-white"
                          : "bg-[#F59E0B] text-slate-950"
                      }`}
                    >
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {track.badge[lang]}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                    {track.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mb-5">
                    {track.subtitle[lang]}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {track.highlights[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isCrimson ? "text-[#E11D48]" : "text-[#F59E0B]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openContactModal(track.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                    isCrimson
                      ? "bg-[#E11D48] text-white hover:bg-rose-700"
                      : "bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-amber-400"
                  }`}
                >
                  <span>{track.cta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Meta & Direct Contacts */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <span>{siteConfig.person.brandDisplay}</span>
              <span className="font-mono font-normal text-xs text-slate-500 dark:text-slate-400">
                · {siteConfig.person.availabilityBadge[lang]}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${siteConfig.contacts.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/5 px-2.5 py-1.5 text-xs font-mono font-semibold text-slate-900 dark:text-white hover:border-[#E11D48]"
              >
                <Mail className="h-3.5 w-3.5 text-[#E11D48]" />
                {siteConfig.contacts.email}
              </a>
              <a
                href={`mailto:${siteConfig.contacts.secondaryEmail}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-[#E11D48]"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {siteConfig.contacts.secondaryEmail}
              </a>
              <a
                href={siteConfig.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 hover:border-sky-500"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-500" />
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

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <a
              href={siteConfig.downloads.cvEnUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
            >
              <FileDown className="h-3.5 w-3.5" />
              CV (EN)
            </a>
            <a
              href={siteConfig.downloads.cvZhUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
            >
              <FileDown className="h-3.5 w-3.5" />
              中文简历
            </a>
            <Link
              href="/dispatch"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              {lang === "en" ? "Dispatch" : "深度洞察"}
            </Link>
            <span className="font-mono">© 2026 {siteConfig.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
