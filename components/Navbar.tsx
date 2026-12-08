"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const { lang, setLang, theme, toggleTheme } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const threshold = pathname === "/" ? window.innerHeight * 0.85 : 48;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !mobileOpen;

  const handleMouseEnter = (id: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.7, delay: 0.15, ease: EASE }
      }
      className={`${
        isHome ? "fixed top-0 inset-x-0" : "sticky top-0"
      } z-40 transition-colors duration-500 ${
        overHero
          ? "bg-gradient-to-b from-[#0B0E14]/55 via-[#0B0E14]/20 to-transparent border-b border-white/10 text-[#F5F3EE]"
          : "bg-[#F5F3EE]/85 dark:bg-[#111110]/85 backdrop-blur-md border-b border-[var(--hairline)] text-[#161615] dark:text-[#EFECE6]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left Brand */}
        <Link
          href="/"
          className="flex items-baseline gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-editorial text-xl sm:text-2xl tracking-tight">
            {siteConfig.person.shortBrand}
          </span>
          <span
            className={`hidden sm:inline-block font-mono text-[10px] tracking-[0.18em] uppercase transition-colors ${
              overHero
                ? "text-[#E6E2DA]/75 group-hover:text-white"
                : "text-[#6B6862] dark:text-[#9B968E] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66]"
            }`}
          >
            {siteConfig.domain}
          </span>
        </Link>

        {/* Desktop Nav with Hover Dropdowns */}
        <nav className="hidden lg:flex items-center gap-7">
          {siteConfig.nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.id;

            const navLinkColor = isActive
              ? overHero
                ? "text-white font-medium"
                : "text-[#7C2D36] dark:text-[#C05A66] font-medium"
              : overHero
                ? "text-[#E6E2DA]/85 hover:text-white"
                : "text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]";

            if (!hasChildren) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`editorial-link-underline py-1 text-xs tracking-wide transition-colors ${navLinkColor}`}
                >
                  {item.label[lang]}
                </Link>
              );
            }

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.href}
                  onFocus={() => handleMouseEnter(item.id)}
                  className={`editorial-link-underline inline-flex items-center gap-1 py-1 text-xs tracking-wide transition-colors ${navLinkColor}`}
                >
                  <span>{item.label[lang]}</span>
                  <ChevronDown
                    className={`h-3 w-3 opacity-65 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                <AnimatePresence>
                  {isOpen && item.children && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="border border-[var(--hairline)] bg-[#FAF9F6]/98 dark:bg-[#1A1917]/98 backdrop-blur-md divide-y divide-[var(--hairline)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.id}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-3 hover:bg-[#ECE8E0]/60 dark:hover:bg-[#111110]/60 transition-colors group"
                          >
                            <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                              {child.label[lang]}
                            </div>
                            {child.caption && (
                              <div className="text-[11px] text-[#6B6862] dark:text-[#9B968E] mt-0.5">
                                {child.caption[lang]}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right Controls: Language + Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`inline-flex items-center rounded-full border p-0.5 transition-colors ${
              overHero
                ? "border-white/25 bg-[#0B0E14]/35"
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
                    ? "bg-[#FAF8F4] text-[#111110] font-medium"
                    : "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110] font-medium"
                  : overHero
                    ? "text-[#E6E2DA]/80 hover:text-white"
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
                    ? "bg-[#FAF8F4] text-[#111110] font-medium"
                    : "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110] font-medium"
                  : overHero
                    ? "text-[#E6E2DA]/80 hover:text-white"
                    : "text-[#6B6862] dark:text-[#9B968E]"
              }`}
            >
              中文
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              overHero
                ? "border-white/25 text-[#F7F5F0] hover:bg-white/10"
                : "border-[var(--hairline)] text-[#161615] dark:text-[#EFECE6] hover:bg-[#ECE8E0] dark:hover:bg-[#1A1917]"
            }`}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              overHero
                ? "border-white/25 text-[#F7F5F0] hover:bg-white/10"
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

      {/* Mobile Click-Accordion Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="lg:hidden overflow-hidden border-t border-[var(--hairline)] bg-[#F5F3EE] dark:bg-[#111110] text-[#161615] dark:text-[#EFECE6]"
          >
            <div className="px-5 py-5 divide-y divide-[var(--hairline)]">
              {siteConfig.nav.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileAccordion === item.id;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3.5 text-sm font-medium text-[#161615] dark:text-[#EFECE6]"
                    >
                      {item.label[lang]}
                    </Link>
                  );
                }

                return (
                  <div key={item.id} className="py-1">
                    <div className="flex items-center justify-between py-2.5">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-sm font-medium text-[#161615] dark:text-[#EFECE6]"
                      >
                        {item.label[lang]}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion(expanded ? null : item.id)
                        }
                        aria-label={`Toggle ${item.label.en} submenu`}
                        className="p-1.5 text-[#6B6862] dark:text-[#9B968E] cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {expanded && item.children && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="overflow-hidden pl-4 pb-3 space-y-2.5 border-l border-[var(--hairline)] ml-1"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.id}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
                            >
                              {child.label[lang]}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
