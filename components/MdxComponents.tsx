import React from "react";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="scroll-mt-24 mt-10 mb-4 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="scroll-mt-24 mt-7 mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100"
    />
  ),
  p: (props) => (
    <p
      {...props}
      className="my-4 text-sm sm:text-base leading-7 text-slate-700 dark:text-slate-300"
    />
  ),
  ul: (props) => (
    <ul
      {...props}
      className="my-4 ml-5 list-disc space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300"
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className="my-4 ml-5 list-decimal space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300"
    />
  ),
  li: (props) => <li {...props} className="leading-7" />,
  strong: (props) => (
    <strong
      {...props}
      className="font-semibold text-slate-900 dark:text-white"
    />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="my-6 rounded-r-xl border-l-4 border-[#E11D48] bg-rose-500/5 px-4 py-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 [&>p]:my-1"
    />
  ),
  hr: () => (
    <hr className="my-8 border-slate-200 dark:border-slate-800" />
  ),
  a: (props) => (
    <a
      {...props}
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-[#E11D48] underline decoration-rose-500/40 underline-offset-4 hover:decoration-[#E11D48]"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-xs sm:text-sm text-[#E11D48] dark:text-amber-300"
    />
  ),
  table: (props) => (
    <div className="my-6 w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table
        {...props}
        className="w-full border-collapse text-left text-xs sm:text-sm"
      />
    </div>
  ),
  thead: (props) => (
    <thead
      {...props}
      className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100"
    />
  ),
  th: (props) => (
    <th
      {...props}
      className="border-b border-slate-200 dark:border-slate-800 px-4 py-3 font-semibold"
    />
  ),
  td: (props) => (
    <td
      {...props}
      className="border-b border-slate-200/70 dark:border-slate-800/70 px-4 py-3 text-slate-700 dark:text-slate-300 align-top"
    />
  ),
};
