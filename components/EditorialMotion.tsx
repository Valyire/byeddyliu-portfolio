"use client";

import React from "react";
import { motion } from "framer-motion";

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
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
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
  imgClassName = "",
  aspectClassName = "aspect-[16/9]",
}: {
  src: string;
  alt: string;
  caption?: string;
  imgClassName?: string;
  aspectClassName?: string;
}) {
  if (!src?.trim()) return null;

  return (
    <figure className="my-12 sm:my-16">
      <div
        className={`relative ${aspectClassName} w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-[#6B6862] dark:text-[#9B968E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
