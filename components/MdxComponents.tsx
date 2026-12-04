import React from "react";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="scroll-mt-24 mt-12 mb-4 font-editorial text-2xl sm:text-3xl tracking-tight text-[#161615] dark:text-[#EFECE6] border-b border-[var(--hairline)] pb-2"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="scroll-mt-24 mt-8 mb-3 font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]"
    />
  ),
  p: (props) => (
    <p
      {...props}
      className="my-5 text-sm sm:text-base leading-8 text-[#161615]/85 dark:text-[#EFECE6]/85"
    />
  ),
  ul: (props) => (
    <ul
      {...props}
      className="my-5 ml-5 list-disc space-y-2.5 text-sm sm:text-base text-[#161615]/85 dark:text-[#EFECE6]/85"
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className="my-5 ml-5 list-decimal space-y-2.5 text-sm sm:text-base text-[#161615]/85 dark:text-[#EFECE6]/85"
    />
  ),
  li: (props) => <li {...props} className="leading-7" />,
  strong: (props) => (
    <strong
      {...props}
      className="font-semibold text-[#161615] dark:text-[#EFECE6]"
    />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="my-7 border-l-2 border-[#7C2D36] dark:border-[#C05A66] bg-[#ECE8E0]/60 dark:bg-[#1A1917] px-5 py-4 text-sm sm:text-base italic text-[#161615] dark:text-[#EFECE6] [&>p]:my-1"
    />
  ),
  hr: () => <hr className="my-10 border-[var(--hairline)]" />,
  a: (props) => (
    <a
      {...props}
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-[#7C2D36] dark:text-[#C05A66] underline decoration-[#7C2D36]/40 underline-offset-4 hover:decoration-[#7C2D36]"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="rounded bg-[#ECE8E0] dark:bg-[#1A1917] px-1.5 py-0.5 font-mono text-xs sm:text-sm text-[#7C2D36] dark:text-[#C05A66]"
    />
  ),
  table: (props) => (
    <div className="my-8 w-full overflow-x-auto border border-[var(--hairline)]">
      <table
        {...props}
        className="w-full border-collapse text-left text-xs sm:text-sm"
      />
    </div>
  ),
  thead: (props) => (
    <thead
      {...props}
      className="bg-[#ECE8E0] dark:bg-[#1A1917] text-[#161615] dark:text-[#EFECE6]"
    />
  ),
  th: (props) => (
    <th
      {...props}
      className="border-b border-[var(--hairline)] px-4 py-3 font-mono text-xs uppercase tracking-wider font-medium"
    />
  ),
  td: (props) => (
    <td
      {...props}
      className="border-b border-[var(--hairline)] px-4 py-3.5 text-[#161615]/85 dark:text-[#EFECE6]/85 align-top"
    />
  ),
};
