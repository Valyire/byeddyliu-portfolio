"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

export function UcircleSystemDiagram() {
  const { lang } = useLanguage();

  const layers = [
    {
      tag: lang === "en" ? "Layer 01" : "第一层",
      title:
        lang === "en"
          ? "Channel Acquisition Architecture"
          : "分渠道获客结构（微信自然流 + 小红书双轨）",
      flow:
        lang === "en"
          ? "WeChat Ecosystem (Zero Paid-Ad Spend): modular Swiss-grid posters + Official Account/Search content timed to Pass Time, Spring intake & July housing. External (Xiaohongshu / RED Note): owned-account content operation + targeted paid traffic promotion."
          : "微信生态（零付费广告投放）：模块化瑞士网格海报与长尾指南对应选课 Pass Time、春季及 7 月租房三大波峰；外部平台（小红书）：采用「自有账号运营 + 精准付费投流」双轨推进。",
      metricLabel:
        lang === "en"
          ? "WeChat Ecosystem Discovery Split (2023–2024 WeChat Index · 100% Non-Paid)"
          : "微信生态流量来源构成（2023–2024 微信指数 · 100% 非付费流量）",
      breakdown: [
        {
          label: lang === "en" ? "Official Accounts" : "公众号内容",
          pct: "73.58%",
          width: "73.58%",
          tone: "bg-[#7C2D36] dark:bg-[#C05A66]",
        },
        {
          label: lang === "en" ? "WeChat Search (搜一搜)" : "微信搜一搜",
          pct: "23.83%",
          width: "23.83%",
          tone: "bg-[#161615] dark:bg-[#EFECE6]",
        },
        {
          label: lang === "en" ? "Video Channels (视频号)" : "视频号",
          pct: "2.59%",
          width: "2.59%",
          tone: "bg-[#9B968E] dark:bg-[#6B6862]",
        },
      ],
    },
    {
      tag: lang === "en" ? "Layer 02" : "第二层",
      title:
        lang === "en"
          ? 'Trust Gate & "4+2" Community Matrix'
          : '学术邮箱准入闸口与“4+2”社群矩阵',
      flow:
        lang === "en"
          ? "Mandatory .edu / .ac.uk email verification (@ucl.ac.uk) → 8+ mutual-aid groups per campus (1,000–1,500+ verified students/campus) staffed under the '4+2' SOP (4 Core Ops Leads + 2 Bot Accounts) + A–Z Faculty & 100+ Course-Code Groups (AMER0010–0039)."
          : "强制 .edu / .ac.uk 学术邮箱认证（@ucl.ac.uk 等）过滤非校内账号 → 单校运维 8+ 个互助群（每校覆盖 1,000–1,500+ 实名学生），依托“4+2”标准流程（4 名核心运营 + 2 个自动化账号）管理，并配设 A–Z 院系与 100+ 课程代码群（AMER0010–0039）。",
      stats:
        lang === "en"
          ? "15,000+ verified students total · Single second-hand listing reached 517 organic views in 5 days"
          : "累计 15,000+ 实名认证学生 · 单条二手闲置帖在 5 天内达成 517 次自然浏览",
    },
    {
      tag: lang === "en" ? "Layer 03" : "第三层",
      title:
        lang === "en"
          ? "B2B2C Commercialization Workflow"
          : "学联协作与本地商户转化流程（B2B2C）",
      flow:
        lang === "en"
          ? "Student union digitization (flagship: UCL CSSA) → 100+ local merchants across London & Boston sorted by LBS walking distance (<300m–561m) → In-app £3/yr digital CSSA card checkout & code redemption (Discover → Activate)."
          : "支持海外学生会数字化管理（旗舰合作：UCL CSSA）→ 对接伦敦与波士顿 100+ 本地商户并按 LBS 步行距离排序（<300m–561m）→ 小程序端内完成 £3/年数字会员卡下单与券码核销（浏览 → 开通）。",
      stats:
        lang === "en"
          ? "100+ London & Boston merchants · Discover → Activate membership workflow"
          : "伦敦及波士顿 100+ 本地商户入驻 · 小程序端内完成会员卡开通与核销",
    },
  ];

  return (
    <figure className="my-12 border-y border-[var(--hairline)]">
      <div className="py-5 border-b border-[var(--hairline)] flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
          {lang === "en"
            ? "Three-Layer Architecture & Monetization Flow"
            : "Ucircle 三层产品架构与商业流程"}
        </figcaption>
        <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
          2023 – Aug 2025
        </span>
      </div>

      <div className="divide-y divide-[var(--hairline)]">
        {layers.map((layer) => (
          <div
            key={layer.tag}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
          >
            <div className="md:col-span-3 space-y-1">
              <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                {layer.tag}
              </div>
              <div className="text-sm font-medium text-[#161615] dark:text-[#EFECE6] leading-snug">
                {layer.title}
              </div>
            </div>

            <div className="md:col-span-9 space-y-4">
              <p className="text-[14.5px] leading-[1.7] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {layer.flow}
              </p>

              {layer.breakdown && (
                <div className="pt-1 space-y-2.5">
                  <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
                    {layer.metricLabel}
                  </div>
                  <div className="h-2 w-full flex overflow-hidden bg-[#ECE8E0] dark:bg-[#1A1917]">
                    {layer.breakdown.map((seg) => (
                      <div
                        key={seg.label}
                        className={seg.tone}
                        style={{ width: seg.width }}
                        title={`${seg.label}: ${seg.pct}`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#6B6862] dark:text-[#9B968E]">
                    {layer.breakdown.map((seg) => (
                      <span
                        key={seg.label}
                        className="inline-flex items-center gap-1.5"
                      >
                        <span className={`h-2 w-2 rounded-full ${seg.tone}`} />
                        <span>
                          {seg.label} {seg.pct}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {layer.stats && (
                <div className="font-mono text-[11.5px] text-[#6B6862] dark:text-[#9B968E]">
                  {layer.stats}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
