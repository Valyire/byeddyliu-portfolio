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
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/70 backdrop-blur-sm p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label={lang === "en" ? "Contact Haoyi (Eddy) Liu" : "联系刘浩一"}
    >
      <div
        className="w-full max-w-lg border border-[var(--hairline)] bg-[#FAF9F6] dark:bg-[#1A1917] p-7 shadow-2xl text-[#161615] dark:text-[#EFECE6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--hairline)] mb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-1">
              {siteConfig.domain} ·{" "}
              {lang === "en" ? "CORRESPONDENCE" : "高管直连通道"}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "Initiate a Strategic Conversation"
                : "发起岗位面试或项目咨询"}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-[#6B6862] hover:text-[#161615] dark:hover:text-[#EFECE6] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="border border-[var(--hairline)] bg-[#ECE8E0]/60 dark:bg-[#111110] p-6 text-center space-y-4">
            <CheckCircle2 className="h-9 w-9 text-[#7C2D36] dark:text-[#C05A66] mx-auto" />
            <h4 className="font-editorial text-2xl">
              {lang === "en"
                ? "Brief Ready for Direct Delivery"
                : "沟通意向已就绪"}
            </h4>
            <p className="text-xs sm:text-sm text-[#6B6862] dark:text-[#9B968E]">
              {isPlaceholderKey
                ? lang === "en"
                  ? `Web3Forms is awaiting an ACCESS_KEY in config/site.ts. Click below to send directly to ${siteConfig.contacts.email}.`
                  : `当前 Web3Forms 处于本地预览模式（在 config/site.ts 填入 ACCESS_KEY 即可零后端永久免费收件）。点击下方按钮可直接发信至 ${siteConfig.contacts.email}。`
                : lang === "en"
                  ? "Thank you. Your inquiry has been transmitted via Web3Forms and Eddy will respond within 24 hours."
                  : "感谢联系，您的信息已通过 Web3Forms 成功提交，刘浩一将在 24 小时内回复。"}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#161615] dark:bg-[#EFECE6] px-5 py-2 text-xs font-medium text-[#F5F3EE] dark:text-[#111110]"
              >
                <Mail className="h-3.5 w-3.5" />
                {lang === "en" ? "Send via Email Client" : "直接发送邮件"}
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-full border border-[var(--hairline)] px-5 py-2 text-xs font-medium cursor-pointer"
              >
                {lang === "en" ? "Close" : "关闭"}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Track Selector */}
            <div className="grid grid-cols-2 border border-[var(--hairline)] divide-x divide-[var(--hairline)]">
              <button
                type="button"
                onClick={() => setSelectedTrack("track-a")}
                className={`p-3 text-left transition-colors cursor-pointer ${
                  selectedTrack === "track-a"
                    ? "bg-[#7C2D36] text-[#F5F3EE] dark:bg-[#C05A66] dark:text-[#111110]"
                    : "hover:bg-[#ECE8E0]/50 dark:hover:bg-[#111110]/50"
                }`}
              >
                <div className="font-mono text-[10px] tracking-wider opacity-80">
                  TRACK A
                </div>
                <div className="text-xs font-medium">
                  {lang === "en"
                    ? "Full-Time Role (HK/Global)"
                    : "全职岗位 (香港/全球)"}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedTrack("track-b")}
                className={`p-3 text-left transition-colors cursor-pointer ${
                  selectedTrack === "track-b"
                    ? "bg-[#7C2D36] text-[#F5F3EE] dark:bg-[#C05A66] dark:text-[#111110]"
                    : "hover:bg-[#ECE8E0]/50 dark:hover:bg-[#111110]/50"
                }`}
              >
                <div className="font-mono text-[10px] tracking-wider opacity-80">
                  TRACK B
                </div>
                <div className="text-xs font-medium">
                  {lang === "en"
                    ? "GTM / OSINT / GIS Advisory"
                    : "出海 / 尽调 / GIS 顾问"}
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1">
                  {lang === "en" ? "Name *" : "姓名 *"}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[var(--hairline)] bg-transparent px-3 py-2 text-sm focus:border-[#7C2D36] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1">
                  {lang === "en" ? "Work Email *" : "工作邮箱 *"}
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[var(--hairline)] bg-transparent px-3 py-2 text-sm focus:border-[#7C2D36] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1">
                {lang === "en"
                  ? "Organization / Fund / Brand"
                  : "机构 / 公司 / 品牌"}
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full border border-[var(--hairline)] bg-transparent px-3 py-2 text-sm focus:border-[#7C2D36] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E] mb-1">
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
                className="w-full border border-[var(--hairline)] bg-transparent px-3 py-2 text-sm focus:border-[#7C2D36] focus:outline-none"
              />
            </div>

            {status === "error" && (
              <p className="text-xs text-[#7C2D36] dark:text-[#C05A66]">
                {lang === "en"
                  ? `Network error submitting via Web3Forms. Email ${siteConfig.contacts.email} directly.`
                  : `Web3Forms 提交遇到网络问题，请直接发邮件至 ${siteConfig.contacts.email}。`}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-col text-[11px] font-mono text-[#6B6862] dark:text-[#9B968E]">
                <a
                  href={mailtoHref}
                  className="hover:text-[#7C2D36] dark:hover:text-[#C05A66] underline"
                >
                  {siteConfig.contacts.email}
                </a>
                <a
                  href={`mailto:${siteConfig.contacts.secondaryEmail}`}
                  className="hover:text-[#7C2D36] dark:hover:text-[#C05A66]"
                >
                  {siteConfig.contacts.secondaryEmail}
                </a>
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-[#161615] dark:bg-[#EFECE6] px-5 py-2.5 text-xs font-medium text-[#F5F3EE] dark:text-[#111110] hover:bg-[#7C2D36] dark:hover:bg-[#C05A66] dark:hover:text-white disabled:opacity-60 transition-colors cursor-pointer"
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
