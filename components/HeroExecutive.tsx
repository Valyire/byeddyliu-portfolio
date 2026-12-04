"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Mail,
  FileDown,
  ArrowUpRight,
  MapPin,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PhoneReveal } from "./PhoneReveal";

export function HeroExecutive() {
  const { lang, openContactModal } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80 bg-executive-grid"
    >
      {/* Subtle Radial Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#E11D48]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#F59E0B]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-4xl"
        >
          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              {siteConfig.person.statusPill[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              {siteConfig.person.locationTag[lang]}
            </span>
          </div>

          {/* Identity & Positioning */}
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              {siteConfig.person.brandDisplay}
            </h1>
            <span className="rounded-md border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-2.5 py-1 font-mono text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              {siteConfig.domain}
            </span>
          </div>

          <p className="text-sm sm:text-base font-medium text-[#E11D48] dark:text-rose-400 mb-5">
            {siteConfig.person.positioning[lang]}
          </p>

          <h2 className="font-serif text-xl sm:text-3xl leading-snug text-slate-800 dark:text-slate-100 mb-4 max-w-3xl">
            {siteConfig.person.heroHeadline[lang]}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-3xl mb-7">
            {siteConfig.person.heroSubheadline[lang]}
          </p>

          {/* Credential Chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {siteConfig.person.credentials[lang].map((cred) => (
              <span
                key={cred}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#111827]/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                {cred}
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => openContactModal("track-a")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 transition-colors cursor-pointer"
            >
              <span>
                {lang === "en"
                  ? "Engage / Advisory Brief"
                  : "发起合作 / 面试预约"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href={
                lang === "en"
                  ? siteConfig.downloads.cvEnUrl
                  : siteConfig.downloads.cvZhUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/90 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
            >
              <FileDown className="h-4 w-4 text-[#F59E0B]" />
              <span>{lang === "en" ? "Download CV (EN)" : "下载中文简历 (PDF)"}</span>
            </a>

            <a
              href={siteConfig.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600 transition-colors"
            >
              <Linkedin className="h-4 w-4 text-sky-500" />
              <span>{siteConfig.contacts.linkedinLabel}</span>
            </a>
          </div>

          {/* Direct Channels + Anti-Scraper Phone Reveal */}
          <div className="flex flex-wrap items-center gap-2.5 pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
            <a
              href={`mailto:${siteConfig.contacts.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/5 px-3 py-2 text-xs sm:text-sm font-mono font-semibold text-slate-900 dark:text-white hover:border-[#E11D48] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#E11D48]" />
              <span>{siteConfig.contacts.email}</span>
            </a>

            <a
              href={`mailto:${siteConfig.contacts.secondaryEmail}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 px-3 py-2 text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-300 hover:border-[#E11D48]/50 transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-slate-400" />
              <span>{siteConfig.contacts.secondaryEmail}</span>
            </a>

            <PhoneReveal
              label={siteConfig.contacts.phones.cn.label}
              parts={siteConfig.contacts.phones.cn.parts}
            />
            <PhoneReveal
              label={siteConfig.contacts.phones.us.label}
              parts={siteConfig.contacts.phones.us.parts}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
