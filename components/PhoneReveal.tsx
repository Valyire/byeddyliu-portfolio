"use client";

import React, { useState } from "react";
import { Phone, Eye, Copy, Check } from "lucide-react";
import { BilingualText } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

interface PhoneRevealProps {
  label: BilingualText;
  parts: readonly [string, string, string, string];
  compact?: boolean;
}

/**
 * Anti-scraper phone disclosure:
 * Full telephone digits are never rendered in SSR HTML; they are assembled
 * dynamically in client state only upon explicit user click.
 */
export function PhoneReveal({ label, parts, compact = false }: PhoneRevealProps) {
  const { lang } = useLanguage();
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const assembled = revealed
    ? parts.join(" ")
    : `${parts[0]} ••• •••• ${parts[3].slice(-2)}`;

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const full = parts.join(" ");
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className={`inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-transparent hover:border-[#7C2D36] dark:hover:border-[#C05A66] transition-colors cursor-pointer ${
          compact ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-xs"
        }`}
      >
        <Phone className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66] shrink-0" />
        <span className="text-[#6B6862] dark:text-[#9B968E] font-medium">
          {label[lang]}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#161615] dark:text-[#EFECE6]">
          <Eye className="h-3 w-3 opacity-60" />
          {lang === "en" ? "Reveal" : "查看"}
        </span>
      </button>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-[#7C2D36]/40 dark:border-[#C05A66]/40 bg-[#ECE8E0]/50 dark:bg-[#1A1917] ${
        compact ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-xs"
      }`}
    >
      <Phone className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66] shrink-0" />
      <a
        href={`tel:${parts.join("")}`}
        className="font-mono font-medium text-[#161615] dark:text-[#EFECE6] hover:underline"
      >
        {assembled}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={lang === "en" ? "Copy phone number" : "复制号码"}
        className="inline-flex items-center justify-center p-0.5 text-[#6B6862] hover:text-[#161615] dark:hover:text-[#EFECE6] cursor-pointer"
      >
        {copied ? (
          <Check className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66]" />
        ) : (
          <Copy className="h-3 w-3" />
        )}
      </button>
    </div>
  );
}
