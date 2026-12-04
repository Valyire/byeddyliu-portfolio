"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function SiteFooter() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-[var(--hairline)] bg-[#F5F3EE] dark:bg-[#111110] text-[#161615] dark:text-[#EFECE6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#6B6862] dark:text-[#9B968E]">
            <Link
              href="/"
              className="text-[#161615] dark:text-[#EFECE6] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
            >
              {siteConfig.domain}
            </Link>
            <span>·</span>
            <span>{siteConfig.person.baseLocation[lang]}</span>
            <span>·</span>
            <a
              href={`mailto:${siteConfig.contacts.email}`}
              className="hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
            >
              {siteConfig.contacts.email}
            </a>
            <span>·</span>
            <a
              href={siteConfig.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
            >
              LinkedIn
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
            <Link
              href="/about"
              className="hover:text-[#161615] dark:hover:text-[#EFECE6] transition-colors"
            >
              {lang === "en" ? "About" : "关于"}
            </Link>
            <span>© 2026 {siteConfig.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
