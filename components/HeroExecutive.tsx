"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function HeroExecutive() {
  const { lang } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#111110] text-[#EFECE6]"
    >
      {/* Visual Layer: Parallax + Ken Burns Editorial Photography */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.heroImageUrl}
          alt="Editorial architectural gallery backdrop"
          className="h-full w-full object-cover animate-ken-burns opacity-75"
        />
      </motion.div>

      {/* Dark-Scrim Vignette for Crisp Typography Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111110]/65 via-[#111110]/35 to-[#111110]/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(17,17,16,0.65)_100%)]"
      />

      {/* Ultra-Subtle Animated Topographic Contour & Grain Overlay */}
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

      {/* Top Spacer for Fixed Transparent Navbar */}
      <div className="relative z-10 pt-24 px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#EFECE6]/65"
        >
          {siteConfig.domain} · HONG KONG · GLOBAL
        </motion.p>
      </div>

      {/* Minimal Editorial Centerpiece */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center"
      >
        {/* Masked Clip-Path Reveal on Display Heading */}
        <div className="overflow-hidden py-2">
          <motion.h1
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="font-editorial text-6xl sm:text-8xl lg:text-[7.5rem] leading-[0.95] tracking-[-0.02em] text-[#EFECE6]"
          >
            By <span className="italic">Eddy</span> Liu
          </motion.h1>
        </div>

        {/* One Concise Bilingual Tagline */}
        <div className="overflow-hidden mt-6">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-2xl text-sm sm:text-base md:text-lg font-normal tracking-wide text-[#EFECE6]/85"
          >
            {siteConfig.person.heroTagline[lang]}
          </motion.p>
        </div>
      </motion.div>

      {/* Delicate Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative z-10 pb-10 flex flex-col items-center"
      >
        <a
          href="#dashboard"
          className="group flex flex-col items-center gap-3 text-[#EFECE6]/70 hover:text-[#EFECE6] transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
            {lang === "en" ? "Scroll" : "向下探索"}
          </span>
          <span className="relative h-12 w-px overflow-hidden bg-[#EFECE6]/25">
            <motion.span
              animate={{ y: ["-100%", "200%"] }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 top-0 h-5 w-px bg-[#EFECE6]"
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
