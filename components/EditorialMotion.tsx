"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function PageFade({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxPhotoBand({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <figure ref={ref} className="my-16 sm:my-24">
      <div className="relative h-64 sm:h-96 w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]">
        <motion.div style={{ y }} className="absolute -inset-y-10 inset-x-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        </motion.div>
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
