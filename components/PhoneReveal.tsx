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

  const assembled = revealed ? parts.join(" ") : `${parts[0]} ••• •••• ${parts[3].slice(-2)}`;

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
        className={`inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 hover:border-amber-500/50 transition-colors cursor-pointer ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-xs sm:text-sm"
        }`}
      >
        <Phone className="h-3.5 w-3.5 text-amber-500 shrink-0" />
        <span className="text-slate-600 dark:text-slate-300 font-medium">
          {label[lang]}
        </span>
        <span className="inline-flex items-center gap-1 rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <Eye className="h-3 w-3" />
          {lang === "en" ? "Reveal" : "点击查看"}
        </span>
      </button>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/5 ${
        compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-xs sm:text-sm"
      }`}
    >
      <Phone className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
      <a
        href={`tel:${parts.join("")}`}
        className="font-mono font-semibold text-slate-900 dark:text-slate-100 hover:underline"
      >
        {assembled}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={lang === "en" ? "Copy phone number" : "复制号码"}
        className="inline-flex items-center justify-center rounded p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
