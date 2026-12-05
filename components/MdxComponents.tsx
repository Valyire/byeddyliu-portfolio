import React from "react";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="scroll-mt-24 mt-12 mb-4 font-editorial text-2xl sm:text-[1.75rem] tracking-tight text-[#161615] dark:text-[#EFECE6] border-b border-[var(--hairline)] pb-2"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="scroll-mt-24 mt-8 mb-3 font-editorial text-xl text-[#161615] dark:text-[#EFECE6]"
    />
  ),
  p: (props) => (
    <p
      {...props}
      className="my-5 text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85"
    />
  ),
  ul: (props) => (
    <ul
      {...props}
      className="my-5 ml-5 list-disc space-y-2.5 text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85"
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className="my-5 ml-5 list-decimal space-y-2.5 text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85"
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
      className="my-7 border-l border-[#7C2D36] dark:border-[#C05A66] pl-5 text-[15.5px] leading-[1.75] italic text-[#161615] dark:text-[#EFECE6] [&>p]:my-1"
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
  img: ({ alt, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={alt ?? ""}
      className="my-6 block w-full h-auto border border-[var(--hairline)] bg-[#ECE8E0]/40 dark:bg-[#1A1917]/60"
    />
  ),
};
