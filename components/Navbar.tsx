"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, openContactModal } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/" || pathname === "";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 transition-all duration-300 ${
        overHero
          ? "bg-transparent border-b border-white/10 text-[#EFECE6]"
          : "bg-[#F5F3EE]/92 dark:bg-[#111110]/92 backdrop-blur-md border-b border-[var(--hairline)] text-[#161615] dark:text-[#EFECE6]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Editorial Brand Identity */}
        <Link
          href="/"
          className="flex items-baseline gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-editorial text-lg sm:text-xl tracking-tight">
            {siteConfig.person.brandDisplay}
          </span>
          <span
            className={`hidden md:inline-block font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
              overHero
                ? "text-[#EFECE6]/60 group-hover:text-[#EFECE6]"
                : "text-[#6B6862] dark:text-[#9B968E] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66]"
            }`}
          >
            {siteConfig.domain}
          </span>
        </Link>

        {/* Quiet Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {siteConfig.nav.map((item) => {
            const isDispatchActive =
              item.href === "/dispatch" && pathname?.startsWith("/dispatch");
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group inline-flex items-baseline gap-1.5 text-xs tracking-wide transition-colors ${
                  isDispatchActive
                    ? "text-[#7C2D36] dark:text-[#C05A66] font-medium"
                    : overHero
                      ? "text-[#EFECE6]/80 hover:text-white"
                      : "text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
                }`}
              >
                <span className="font-mono text-[10px] opacity-60">
                  {item.index}
                </span>
                <span>{item.label[lang]}</span>
              </Link>
            );
          })}
        </nav>

        {/* Minimal Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bilingual Switcher */}
          <div
            className={`inline-flex items-center rounded-full border p-0.5 transition-colors ${
              overHero
                ? "border-white/20 bg-black/20"
                : "border-[var(--hairline)] bg-[#ECE8E0]/70 dark:bg-[#1A1917]"
            }`}
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-0.5 text-[11px] font-mono rounded-full transition-colors cursor-pointer ${
                lang === "en"
                  ? overHero
                    ? "bg-[#EFECE6] text-[#111110] font-medium"
                    : "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110] font-medium"
                  : overHero
                    ? "text-[#EFECE6]/70 hover:text-white"
                    : "text-[#6B6862] dark:text-[#9B968E]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("zh")}
              className={`px-2.5 py-0.5 text-[11px] rounded-full transition-colors cursor-pointer ${
                lang === "zh"
                  ? overHero
                    ? "bg-[#EFECE6] text-[#111110] font-medium"
                    : "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110] font-medium"
                  : overHero
                    ? "text-[#EFECE6]/70 hover:text-white"
                    : "text-[#6B6862] dark:text-[#9B968E]"
              }`}
            >
              中文
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              overHero
                ? "border-white/20 text-[#EFECE6] hover:bg-white/10"
                : "border-[var(--hairline)] text-[#161615] dark:text-[#EFECE6] hover:bg-[#ECE8E0] dark:hover:bg-[#1A1917]"
            }`}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Editorial Inquiry Link */}
          <button
            type="button"
            onClick={() => openContactModal("track-a")}
            className={`hidden sm:inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
              overHero
                ? "border-white/30 text-[#EFECE6] hover:bg-[#EFECE6] hover:text-[#111110]"
                : "border-[#7C2D36] text-[#7C2D36] dark:border-[#C05A66] dark:text-[#C05A66] hover:bg-[#7C2D36] hover:text-[#F5F3EE] dark:hover:bg-[#C05A66] dark:hover:text-[#111110]"
            }`}
          >
            <span>{lang === "en" ? "Inquire" : "预约沟通"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-full border cursor-pointer ${
              overHero
                ? "border-white/25 text-[#EFECE6]"
                : "border-[var(--hairline)] text-[#161615] dark:text-[#EFECE6]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--hairline)] bg-[#F5F3EE] dark:bg-[#111110] text-[#161615] dark:text-[#EFECE6] px-5 py-5 space-y-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6B6862] dark:text-[#9B968E] pb-3 border-b border-[var(--hairline)]">
            <span>{siteConfig.domain}</span>
            <span>{siteConfig.person.availabilityBadge[lang]}</span>
          </div>
          <div className="flex flex-col space-y-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-2.5 py-2 text-sm text-[#161615] dark:text-[#EFECE6] hover:text-[#7C2D36]"
              >
                <span className="font-mono text-[11px] text-[#6B6862]">
                  {item.index} /
                </span>
                <span>{item.label[lang]}</span>
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openContactModal("track-a");
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#7C2D36] bg-[#7C2D36] px-4 py-2.5 text-xs font-medium tracking-wide text-[#F5F3EE]"
          >
            <span>
              {lang === "en" ? "Initiate Correspondence" : "发起合作 / 面试预约"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </header>
  );
}
