"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { EDITORIAL_EASE } from "./EditorialMotion";

export function HomeView() {
  const { lang } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  return (
    <div>
      {/* 1. Full-Viewport (100vh) Pure Atmospheric Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#111110] text-[#EFECE6]"
      >
        {/* Parallax + Ken Burns Atmospheric Photography */}
        <motion.div
          style={{ y: bgY }}
          className="pointer-events-none absolute -inset-y-12 inset-x-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.heroImageUrl}
            alt="Atmospheric architectural vista"
            className="h-full w-full object-cover animate-ken-burns opacity-75"
          />
        </motion.div>

        {/* Refined Dark-Scrim Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111110]/65 via-[#111110]/35 to-[#111110]/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(17,17,16,0.68)_100%)]"
        />

        {/* Animated Topographic Contour SVG Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12] animate-contour-drift"
        >
          <g fill="none" stroke="#EFECE6" strokeWidth="0.75">
            <path d="M-80 220 C 260 140, 520 340, 880 230 C 1180 140, 1340 240, 1520 190" />
            <path d="M-60 360 C 310 260, 560 470, 930 350 C 1200 260, 1360 370, 1520 320" />
            <path d="M-40 520 C 340 410, 620 620, 990 480 C 1230 390, 1380 510, 1520 460" />
            <path d="M-20 690 C 360 580, 660 760, 1060 640 C 1270 570, 1400 680, 1540 640" />
          </g>
        </svg>

        {/* Top Quiet Index */}
        <div className="relative z-10 pt-24 px-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#EFECE6]/65"
          >
            {siteConfig.domain} · {siteConfig.person.baseLocation[lang]}
          </motion.p>
        </div>

        {/* Centered Editorial Title & 1-Line Positioning */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center"
        >
          <div className="overflow-hidden py-2">
            <motion.h1
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              className="font-editorial text-5xl sm:text-7xl lg:text-[6.75rem] leading-[0.98] tracking-[-0.02em] text-[#EFECE6]"
            >
              <span className="italic">Eddy</span> Liu · 刘浩一
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-6">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.25,
                ease: EDITORIAL_EASE,
              }}
              className="max-w-2xl text-sm sm:text-base md:text-lg font-normal tracking-wide text-[#EFECE6]/85"
            >
              {siteConfig.person.positioning[lang]}
            </motion.p>
          </div>
        </motion.div>

        {/* Delicate Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative z-10 pb-10 flex flex-col items-center"
        >
          <a
            href="#portals"
            className="group flex flex-col items-center gap-3 text-[#EFECE6]/70 hover:text-[#EFECE6] transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
              {lang === "en" ? "Explore" : "向下探索"}
            </span>
            <span className="relative h-12 w-px overflow-hidden bg-[#EFECE6]/25">
              <motion.span
                animate={{ y: ["-100%", "200%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-x-0 top-0 h-5 w-px bg-[#EFECE6]"
              />
            </span>
          </a>
        </motion.div>
      </section>

      {/* 2. Minimal Kinetic Marquee */}
      <div className="overflow-hidden border-b border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#181715] py-4 select-none">
        <div className="animate-marquee">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="font-editorial text-lg sm:text-xl tracking-[0.14em] text-[#6B6862] dark:text-[#9B968E] whitespace-nowrap px-8"
            >
              {siteConfig.marquee[lang]}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Asymmetric 2x2 Visual Chapter Portals */}
      <section
        id="portals"
        className="mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-[var(--hairline)] mb-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
              {lang === "en" ? "INDEX / CHAPTERS" : "目录 / 四个篇章"}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "Selected Domains of Work"
                : "研究、实践、构建与思考"}
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
          >
            <span>{lang === "en" ? "About & Contact" : "关于与联络"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 lg:gap-x-14 lg:gap-y-24">
          {siteConfig.portals.map((portal, idx) => (
            <motion.div
              key={portal.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.07,
                ease: EDITORIAL_EASE,
              }}
              className={idx % 2 === 1 ? "md:mt-16" : ""}
            >
              <Link href={portal.href} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917] mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portal.imageUrl}
                    alt={portal.title[lang]}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B6862] dark:text-[#9B968E] mb-2">
                  <span className="text-[#7C2D36] dark:text-[#C05A66]">
                    {portal.index}
                  </span>
                  <span>{portal.kicker[lang]}</span>
                </div>

                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] transition-colors">
                    {portal.title[lang]}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-[#6B6862] group-hover:text-[#7C2D36] dark:group-hover:text-[#C05A66] group-hover:translate-x-1 transition-all shrink-0" />
                </div>

                <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {portal.subtitle[lang]}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
