"use client";

import React, { useState } from "react";
import { CheckCircle2, FileText, Linkedin, Mail, Send } from "lucide-react";
import aboutData from "@/data/about.json";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";

export function AboutView() {
  const { lang } = useLanguage();
  const [activeLensIdx, setActiveLensIdx] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );

  const activeLens =
    aboutData.experienceLenses[activeLensIdx] || aboutData.experienceLenses[0];

  const isPlaceholderKey = siteConfig.web3formsAccessKey.includes(
    "YOUR_WEB3FORMS_ACCESS_KEY"
  );

  const mailtoHref = `mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
    `[${siteConfig.domain}] Correspondence from ${name || "Reader"}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    if (isPlaceholderKey) {
      setTimeout(() => setStatus("sent"), 250);
      return;
    }

    try {
      const res = await fetch(siteConfig.web3formsEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: siteConfig.web3formsAccessKey,
          subject: `[${siteConfig.domain}] Note from ${name}`,
          from_name: `${siteConfig.domain} Correspondence`,
          name,
          email,
          message,
          botcheck: "",
        }),
      });
      const result = (await res.json()) as { success?: boolean };
      if (!res.ok || !result.success) throw new Error("Failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <PageFade className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      {/* Portrait & Narrative Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-[var(--hairline)]">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={aboutData.portraitImage}
              alt={aboutData.title[lang]}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
            {aboutData.timeline[lang].map((city, idx) => (
              <React.Fragment key={city}>
                <span>{city}</span>
                {idx < aboutData.timeline[lang].length - 1 && <span>→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
              {aboutData.eyebrow[lang]}
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161615] dark:text-[#EFECE6] leading-[1.04] mb-4">
              {aboutData.title[lang]}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6862] dark:text-[#9B968E] mb-8">
              {aboutData.subtitle[lang]}
            </p>

            <div className="space-y-5">
              {aboutData.narrative[lang].map((para, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base leading-8 text-[#161615]/85 dark:text-[#EFECE6]/85"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--hairline)] flex flex-wrap items-center gap-4 text-xs font-mono">
            <a
              href={`mailto:${siteConfig.contacts.email}`}
              className="inline-flex items-center gap-2 text-[#161615] dark:text-[#EFECE6] hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
            >
              <Mail className="h-3.5 w-3.5 text-[#7C2D36] dark:text-[#C05A66]" />
              <span>{siteConfig.contacts.email}</span>
            </a>
            <span className="text-[#6B6862]">·</span>
            <a
              href={siteConfig.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>{siteConfig.contacts.linkedinLabel}</span>
            </a>
            <span className="text-[#6B6862]">·</span>
            <a
              href={
                lang === "zh"
                  ? siteConfig.downloads.cvZhUrl
                  : siteConfig.downloads.cvEnUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>
                {lang === "en" ? "Curriculum Vitae (PDF)" : "个人履历 (PDF)"}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Education, Distinctions, Technical Stack & Languages */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-20 border-b border-[var(--hairline)]">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Education & Distinctions" : "教育背景与学术认证"}
          </h2>
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {aboutData.education.map((edu, i) => (
              <div key={i} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                    {edu.degree[lang]}
                  </div>
                  <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                    {edu.period}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] mt-1">
                  {edu.institution[lang]} · {edu.location[lang]}
                </div>
                <div className="text-xs text-[#6B6862] dark:text-[#9B968E] mt-2">
                  {edu.note[lang]}
                </div>
              </div>
            ))}
          </div>

          <ul className="space-y-2 pt-2 text-xs text-[#6B6862] dark:text-[#9B968E]">
            {aboutData.distinctions[lang].map((d, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-[#7C2D36] dark:text-[#C05A66]">
                  —
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Technical Stack" : "技术与工具栈"}
          </h2>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {aboutData.stack[lang].map((item) => (
              <li
                key={item}
                className="py-3.5 text-sm text-[#161615] dark:text-[#EFECE6]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Languages" : "工作语言"}
          </h2>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {aboutData.languages[lang].map((item) => (
              <li
                key={item}
                className="py-3.5 text-sm text-[#161615] dark:text-[#EFECE6]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Three-Lens Experience Dossier (Synthesizing 3 Oriented CVs) */}
      <section className="py-20 border-b border-[var(--hairline)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--hairline)] mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-2">
              {lang === "en"
                ? "EXPERIENCE · THREE LENSES"
                : "多维履历 · 三个切面"}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "Selected Institutional & Field Roles"
                : "机构研究、商业构建与学术编务脉络"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-5">
            {aboutData.experienceLenses.map((lens, idx) => (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveLensIdx(idx)}
                className={`pb-2 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                  activeLensIdx === idx
                    ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6]"
                    : "border-transparent text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
                }`}
              >
                {lens.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-[#6B6862] dark:text-[#9B968E] max-w-3xl mb-8">
          {activeLens.summary[lang]}
        </p>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {activeLens.entries.map((entry, idx) => (
            <div
              key={idx}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-4 space-y-1">
                <div className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {entry.period}
                </div>
                <div className="font-medium text-sm text-[#161615] dark:text-[#EFECE6]">
                  {entry.org[lang]}
                </div>
              </div>
              <div className="lg:col-span-8 space-y-2">
                <div className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                  {entry.role[lang]}
                </div>
                <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {entry.detail[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Understated Correspondence Form */}
      <section className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "CORRESPONDENCE" : "通信与交流"}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Write a Note" : "发送邮件留言"}
          </h2>
          <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "For research exchanges, speaking, or independent project inquiries across APAC and North America."
              : "欢迎就实证研究、跨区域商业交流、空间叙事或独立协作致信。"}
          </p>
        </div>

        <div className="lg:col-span-7">
          {status === "sent" ? (
            <div className="border border-[var(--hairline)] bg-[#ECE8E0]/60 dark:bg-[#1A1917] p-8 space-y-4">
              <CheckCircle2 className="h-7 w-7 text-[#7C2D36] dark:text-[#C05A66]" />
              <h3 className="font-editorial text-2xl">
                {lang === "en" ? "Message Prepared" : "留言已就绪"}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6862] dark:text-[#9B968E]">
                {isPlaceholderKey
                  ? lang === "en"
                    ? `Web3Forms is awaiting an ACCESS_KEY in config/site.ts. You may send directly to ${siteConfig.contacts.email} below.`
                    : `当前表单处于预览模式（在 config/site.ts 配置 Web3Forms ACCESS_KEY 后可直接提交）。点击下方可直接发送邮件至 ${siteConfig.contacts.email}。`
                  : lang === "en"
                    ? "Thank you for writing. Your note has been sent via Web3Forms."
                    : "感谢来信，信息已通过 Web3Forms 发送成功。"}
              </p>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#161615] dark:bg-[#EFECE6] px-5 py-2 text-xs font-medium text-[#F5F3EE] dark:text-[#111110]"
              >
                <Mail className="h-3.5 w-3.5" />
                {siteConfig.contacts.email}
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1.5">
                    {lang === "en" ? "Name *" : "姓名 *"}
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-[var(--hairline)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[#7C2D36] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1.5">
                    {lang === "en" ? "Email *" : "邮箱 *"}
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[var(--hairline)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[#7C2D36] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1.5">
                  {lang === "en" ? "Message *" : "内容 *"}
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[var(--hairline)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[#7C2D36] focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {lang === "en"
                    ? `Submission error. Please write directly to ${siteConfig.contacts.email}.`
                    : `提交失败，请直接发邮件至 ${siteConfig.contacts.email}。`}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-[#161615] dark:bg-[#EFECE6] px-6 py-2.5 text-xs font-medium text-[#F5F3EE] dark:text-[#111110] hover:bg-[#7C2D36] dark:hover:bg-[#C05A66] dark:hover:text-white transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {status === "submitting"
                    ? lang === "en"
                      ? "Sending..."
                      : "发送中..."
                    : lang === "en"
                      ? "Send Note"
                      : "发送留言"}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </PageFade>
  );
}
