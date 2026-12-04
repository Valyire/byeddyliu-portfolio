"use client";

import React, { useEffect, useState } from "react";
import { X, Send, CheckCircle2, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage, TrackChoice } from "./LanguageProvider";

export function ContactModal() {
  const { lang, contactOpen, contactTrack, closeContactModal } = useLanguage();
  const [selectedTrack, setSelectedTrack] = useState<TrackChoice>(contactTrack);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  useEffect(() => {
    setSelectedTrack(contactTrack);
  }, [contactTrack]);

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContactModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactOpen, closeContactModal]);

  if (!contactOpen) return null;

  const isPlaceholderKey = siteConfig.web3formsAccessKey.includes(
    "YOUR_WEB3FORMS_ACCESS_KEY"
  );

  const trackLabel =
    selectedTrack === "track-a"
      ? "Track A · Full-Time Role"
      : "Track B · Strategic Advisory";

  const mailtoHref = `mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
    `[${trackLabel}] Inquiry from ${name || "Executive Contact"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\n\n${message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    if (isPlaceholderKey) {
      setTimeout(() => {
        setStatus("sent");
      }, 250);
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
          subject: `[${siteConfig.domain}] ${trackLabel} — ${name}`,
          from_name: `${siteConfig.domain} Executive Desk`,
          track: selectedTrack,
          name,
          email,
          organization,
          message,
          botcheck: "",
        }),
      });
      const result = (await res.json()) as { success?: boolean };
      if (!res.ok || !result.success) throw new Error("Submission failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const resetAndClose = () => {
    setStatus("idle");
    setName("");
    setEmail("");
    setOrganization("");
    setMessage("");
    closeContactModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label={lang === "en" ? "Contact Haoyi (Eddy) Liu" : "联系刘昊熠"}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#E11D48] mb-1">
              {siteConfig.domain} · {lang === "en" ? "EXECUTIVE DESK" : "高管直连通道"}
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {lang === "en"
                ? "Initiate a Strategic Conversation"
                : "发起岗位面试或项目咨询"}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-4">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === "en"
                ? "Brief Ready for Direct Delivery"
                : "沟通意向已就绪"}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {isPlaceholderKey
                ? lang === "en"
                  ? `Web3Forms is awaiting an ACCESS_KEY in config/site.ts. Click below to send directly to ${siteConfig.contacts.email}.`
                  : `当前 Web3Forms 处于本地预览模式（在 config/site.ts 填入 ACCESS_KEY 即可零后端永久免费收件）。点击下方按钮可直接发信至 ${siteConfig.contacts.email}。`
                : lang === "en"
                  ? "Thank you. Your inquiry has been transmitted via Web3Forms and Eddy will respond within 24 hours."
                  : "感谢联系，您的信息已通过 Web3Forms 成功提交，刘昊熠将在 24 小时内回复。"}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                <Mail className="h-3.5 w-3.5" />
                {lang === "en" ? "Send via Email Client" : "直接发送邮件"}
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {lang === "en" ? "Close" : "关闭"}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Track Selector */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedTrack("track-a")}
                className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                  selectedTrack === "track-a"
                    ? "border-[#E11D48] bg-rose-500/10"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="font-mono text-[10px] font-bold text-[#E11D48]">
                  TRACK A
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {lang === "en" ? "Full-Time Role (HK/Global)" : "全职岗位 (香港/全球)"}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedTrack("track-b")}
                className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                  selectedTrack === "track-b"
                    ? "border-[#F59E0B] bg-amber-500/10"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="font-mono text-[10px] font-bold text-[#F59E0B]">
                  TRACK B
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {lang === "en" ? "GTM / OSINT / GIS Advisory" : "出海 / 尽调 / GIS 顾问"}
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {lang === "en" ? "Your Name *" : "您的姓名 *"}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#E11D48] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {lang === "en" ? "Work Email *" : "工作邮箱 *"}
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#E11D48] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {lang === "en" ? "Organization / Fund / Brand" : "所在机构 / 公司 / 品牌"}
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#E11D48] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {lang === "en" ? "Mandate / Role Brief *" : "沟通背景与核心需求 *"}
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Share role scope, timeline, or advisory deliverables..."
                    : "简述岗位方向、合作项目范围或期望沟通时间..."
                }
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#E11D48] focus:outline-none"
              />
            </div>

            {status === "error" && (
              <p className="text-xs text-[#E11D48]">
                {lang === "en"
                  ? `Network error submitting via Web3Forms. Email ${siteConfig.contacts.email} directly.`
                  : `Web3Forms 提交遇到网络问题，请直接发邮件至 ${siteConfig.contacts.email}。`}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-col text-[11px] font-mono text-slate-500">
                <a href={mailtoHref} className="hover:text-[#E11D48] underline">
                  {siteConfig.contacts.email}
                </a>
                <a
                  href={`mailto:${siteConfig.contacts.secondaryEmail}`}
                  className="hover:text-[#E11D48]"
                >
                  {siteConfig.contacts.secondaryEmail}
                </a>
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {status === "submitting"
                    ? lang === "en"
                      ? "Sending..."
                      : "发送中..."
                    : lang === "en"
                      ? "Submit Inquiry"
                      : "确认发送"}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
