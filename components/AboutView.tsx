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
    <PageFade className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      {/* Portrait & Narrative Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--hairline)]">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] w-full overflow-hidden border border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#1A1917]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={aboutData.portraitImage}
              alt={aboutData.title[lang]}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#6B6862] dark:text-[#9B968E]">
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
            <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
              {aboutData.eyebrow[lang]}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
              {aboutData.title[lang]}
            </h1>
            <p className="text-[15.5px] text-[#6B6862] dark:text-[#9B968E] mb-8">
              {aboutData.subtitle[lang]}
            </p>

            <div className="max-w-[65ch] space-y-5">
              {aboutData.narrative[lang].map((para, i) => (
                <p
                  key={i}
                  className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--hairline)] flex flex-wrap items-center gap-4 text-xs">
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
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-b border-[var(--hairline)]">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Education & Distinctions" : "教育背景与学术认证"}
          </h2>
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {aboutData.education.map((edu, i) => (
              <div key={i} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                    {edu.degree[lang]}
                  </div>
                  <span className="text-xs text-[#6B6862] dark:text-[#9B968E]">
                    {edu.period}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] mt-1">
                  {edu.institution[lang]} · {edu.location[lang]}
                </div>
                <div className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E] mt-2">
                  {edu.note[lang]}
                </div>
              </div>
            ))}
          </div>

          <ul className="space-y-2 pt-2 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
            {aboutData.distinctions[lang].map((d, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-[#7C2D36] dark:text-[#C05A66]">—</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <h2 className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Technical Stack" : "技术与工具栈"}
          </h2>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {aboutData.stack[lang].map((item) => (
              <li
                key={item}
                className="py-3 text-sm text-[#161615] dark:text-[#EFECE6]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <h2 className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Languages" : "工作语言"}
          </h2>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {aboutData.languages[lang].map((item) => (
              <li
                key={item}
                className="py-3 text-sm text-[#161615] dark:text-[#EFECE6]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Clean Hairline Credential Rows */}
      <section className="py-12 border-b border-[var(--hairline)]">
        <p className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66] mb-4">
          {lang === "en" ? "Credentials & Profile" : "学历、认证与工具档案"}
        </p>
        <dl className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {aboutData.credentials.map((row) => (
            <div
              key={row.label.en}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <dt className="sm:col-span-3 font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                {row.label[lang]}
              </dt>
              <dd className="sm:col-span-9 text-sm leading-relaxed text-[#161615] dark:text-[#EFECE6]">
                {row.value[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Three-Lens Experience Dossier */}
      <section className="py-16 border-b border-[var(--hairline)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--hairline)] mb-8">
          <div>
            <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-2">
              {lang === "en" ? "Experience · Three Tracks" : "工作履历 · 三个面向"}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "Institutional, Field & Editorial Roles"
                : "机构研究、商业实践与学术编务经历"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-6">
            {aboutData.experienceLenses.map((lens, idx) => (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveLensIdx(idx)}
                className={`pb-1.5 text-xs border-b transition-colors cursor-pointer ${
                  activeLensIdx === idx
                    ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6] font-medium"
                    : "border-transparent text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
                }`}
              >
                {lens.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[14.5px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E] max-w-3xl mb-8">
          {activeLens.summary[lang]}
        </p>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {activeLens.entries.map((entry, idx) => (
            <div
              key={idx}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-4 space-y-1">
                <div className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
                  {entry.period}
                </div>
                <div className="font-medium text-sm text-[#161615] dark:text-[#EFECE6]">
                  {entry.org[lang]}
                </div>
              </div>
              <div className="lg:col-span-8 max-w-[65ch] space-y-2">
                <div className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
                  {entry.role[lang]}
                </div>
                <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
                  {entry.detail[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Understated Correspondence Form */}
      <section className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
            {lang === "en" ? "Correspondence" : "通信与联络"}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Write a Note" : "发送邮件留言"}
          </h2>
          <p className="text-[14.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Welcome notes on empirical research, fieldwork across APAC and North America, or small software collaborations."
              : "欢迎就实证研究、亚太与北美田野观察或研究工具开发来信交流。"}
          </p>
        </div>

        <div className="lg:col-span-7">
          {status === "sent" ? (
            <div className="border border-[var(--hairline)] bg-[#ECE8E0]/50 dark:bg-[#1A1917] p-8 space-y-4">
              <CheckCircle2 className="h-6 w-6 text-[#7C2D36] dark:text-[#C05A66]" />
              <h3 className="font-editorial text-2xl">
                {lang === "en" ? "Message Prepared" : "留言已就绪"}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6862] dark:text-[#9B968E]">
                {isPlaceholderKey
                  ? lang === "en"
                    ? `Web3Forms is awaiting an ACCESS_KEY in config/site.ts. You can write directly to ${siteConfig.contacts.email} below.`
                    : `当前表单处于预览模式（在 config/site.ts 配置 Web3Forms ACCESS_KEY 后即可直发）。也可点击下方直接发送邮件至 ${siteConfig.contacts.email}。`
                  : lang === "en"
                    ? "Thank you for writing. Your note has been sent."
                    : "感谢来信，留言已发出。"}
              </p>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 border border-[#161615] dark:border-[#EFECE6] px-5 py-2 text-xs text-[#161615] dark:text-[#EFECE6] hover:bg-[#161615] hover:text-[#F5F3EE] dark:hover:bg-[#EFECE6] dark:hover:text-[#111110] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                {siteConfig.contacts.email}
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#6B6862] dark:text-[#9B968E] mb-1.5">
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
                  <label className="block text-xs text-[#6B6862] dark:text-[#9B968E] mb-1.5">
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
                <label className="block text-xs text-[#6B6862] dark:text-[#9B968E] mb-1.5">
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
                    : `提交失败，请直接写信至 ${siteConfig.contacts.email}。`}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 border border-[#161615] dark:border-[#EFECE6] bg-[#161615] dark:bg-[#EFECE6] px-6 py-2.5 text-xs font-medium text-[#F5F3EE] dark:text-[#111110] hover:bg-[#7C2D36] hover:border-[#7C2D36] dark:hover:bg-[#C05A66] dark:hover:border-[#C05A66] dark:hover:text-white transition-colors cursor-pointer"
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
