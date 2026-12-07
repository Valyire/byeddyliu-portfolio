"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageProvider";

type PanelFilter = "all" | "buyers" | "nonBuyers";

interface BuyerGapRow {
  pct: number;
  label: { en: string; zh: string };
  detail: { en: string; zh: string };
  highlight?: boolean;
}

interface NonBuyerTriggerRow {
  score: number;
  label: { en: string; zh: string };
  note: { en: string; zh: string };
  highlight?: boolean;
}

const BUYER_GAPS: BuyerGapRow[] = [
  {
    pct: 76.2,
    highlight: true,
    label: {
      en: "Single-Meal Price Ceiling <= $15",
      zh: "单餐可接受价格上限 <= $15",
    },
    detail: {
      en: "33.3% under $10; 42.9% $10–$15",
      zh: "33.3% 接受 $10 以下；42.9% 集中于 $10–$15",
    },
  },
  {
    pct: 76.2,
    highlight: true,
    label: {
      en: "Regional Chinese Cuisine Demand",
      zh: "地道中餐细分风味偏好",
    },
    detail: {
      en: "Sichuan, Cantonese, Huaiyang vs. 28.6% JP/KR/Western",
      zh: "川菜/粤菜/淮扬菜需求占 76.2%，日韩及西式合计 28.6%",
    },
  },
  {
    pct: 66.7,
    label: {
      en: "3–5 Min Microwave Reheat Constraint",
      zh: "3–5 分钟微波复热硬性窗口",
    },
    detail: {
      en: "Collides directly with frozen-rice moisture loss",
      zh: "与冷冻米饭微波加热脱水干硬直接冲突",
    },
  },
  {
    pct: 66.7,
    label: {
      en: "Top Repurchase Barriers",
      zh: "核心复购障碍（菜单与调味）",
    },
    detail: {
      en: "Limited SKU rotation, menu fatigue & poor seasoning/texture",
      zh: "菜品轮换少导致味觉疲劳，及调味/口感稳定性不足",
    },
  },
  {
    pct: 52.4,
    label: {
      en: "Critical Taste Assessment",
      zh: "市场现有口味负面评价合计",
    },
    detail: {
      en: "38.1% mediocre/industrial + 14.3% dissatisfied (only 4.8% very satisfied)",
      zh: "38.1% 认为平庸/工业感重 + 14.3% 不满意（仅 4.8% 非常满意）",
    },
  },
  {
    pct: 23.8,
    label: {
      en: "Western Subscription Usage vs. Asian Grocery",
      zh: "西式周订平台 vs. 亚超/线上生鲜渠道",
    },
    detail: {
      en: "23.8% CookUnity/Factor/HelloFresh vs. 71.4% Weee!/Yamibuy/Amazon",
      zh: "仅 23.8% 使用西式周订平台，71.4% 集中在 Weee!/Yamibuy/Amazon",
    },
  },
];

const NON_BUYER_TRIGGERS: NonBuyerTriggerRow[] = [
  {
    score: 4.6,
    highlight: true,
    label: {
      en: "Restaurant-Grade Taste & Freshness",
      zh: "接近餐厅堂食的风味与新鲜度",
    },
    note: {
      en: "Co-primary conversion threshold",
      zh: "并列最高转化动因",
    },
  },
  {
    score: 4.6,
    highlight: true,
    label: {
      en: "Complex Dishes Hard to Cook at Home",
      zh: "家常难以自制的复杂硬菜",
    },
    note: {
      en: "Co-primary conversion threshold",
      zh: "并列最高转化动因",
    },
  },
  {
    score: 3.4,
    label: {
      en: "Price Benchmarked at ~60% of Takeout",
      zh: "定价约为外卖堂食 60%",
    },
    note: {
      en: "Secondary price anchor",
      zh: "次级价格参考锚点",
    },
  },
  {
    score: 2.6,
    label: {
      en: "\"Zero-Additive / Organic\" Label",
      zh: "“零添加 / 有机”清洁标签",
    },
    note: {
      en: "Secondary relative to taste & dish complexity",
      zh: "显著低于口味还原度与菜式复杂度得分",
    },
  },
];

export function PreparedMealSurveyChart() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<PanelFilter>("all");

  const showBuyers = filter === "all" || filter === "buyers";
  const showNonBuyers = filter === "all" || filter === "nonBuyers";

  return (
    <section className="my-10 py-8 border-y border-[var(--hairline)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--hairline)]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C2D36] dark:text-[#C05A66] mb-1.5">
            {lang === "en"
              ? "Primary Consumer Survey · April 2026 (n = 26)"
              : "一手消费者问卷调研 · 2026 年 4 月（n = 26）"}
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
            {lang === "en"
              ? "Prepared-Meal Structural Gaps & Non-Buyer Conversion Triggers"
              : "北美预制餐市场结构缺口与未购人群转化动因"}
          </h3>
          <p className="text-xs text-[#6B6862] dark:text-[#9B968E] mt-1">
            {lang === "en"
              ? "Sample split: 21 active/past buyers (80.8%) · 5 non-buyers (19.2%)."
              : "样本结构：21 位已购/曾购用户（80.8%）· 5 位未购受访者（19.2%）。"}
          </p>
        </div>

        <div
          className="inline-flex border border-[var(--hairline)] text-[11px] shrink-0"
          role="group"
          aria-label={lang === "en" ? "Survey panel view" : "问卷面板切换"}
        >
          {(
            [
              {
                id: "all",
                en: "Both Panels",
                zh: "全部面板",
              },
              {
                id: "buyers",
                en: "Buyers (n=21)",
                zh: "已购人群 (n=21)",
              },
              {
                id: "nonBuyers",
                en: "Non-Buyers (n=5)",
                zh: "未购人群 (n=5)",
              },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110]"
                    : "text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
                }`}
              >
                {tab[lang]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-10 pt-8">
        {showBuyers && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Panel 1 — Structural Market Gaps (Buyers, n = 21)"
                  : "面板一 — 结构性市场缺口（已购消费者，n = 21）"}
              </h4>
              <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en" ? "Share of buyer respondents (%)" : "占已购受访者比例（%）"}
              </span>
            </div>

            <div className="space-y-5">
              {BUYER_GAPS.map((row, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[13.5px] font-medium text-[#161615] dark:text-[#EFECE6]">
                        {row.label[lang]}
                      </span>
                      <span className="sm:ml-2.5 block sm:inline text-xs text-[#6B6862] dark:text-[#9B968E]">
                        {row.detail[lang]}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        row.highlight
                          ? "text-[#7C2D36] dark:text-[#C05A66] font-medium"
                          : "text-[#161615] dark:text-[#EFECE6]"
                      }`}
                    >
                      {row.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#D6D1C7]/60 dark:bg-[#2A2926]">
                    <div
                      className={`h-1.5 ${
                        row.highlight
                          ? "bg-[#7C2D36] dark:bg-[#C05A66]"
                          : "bg-[#161615] dark:bg-[#EFECE6]"
                      }`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showNonBuyers && (
          <div
            className={
              showBuyers ? "pt-8 border-t border-[var(--hairline)]" : ""
            }
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Panel 2 — Stated vs. Revealed Conversion Triggers (Non-Buyers, n = 5)"
                  : "面板二 — 口头担忧与真实转化动因对比（未购人群，n = 5）"}
              </h4>
              <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en" ? "Mean rating (1–5 scale)" : "平均重要度评分（1–5 分制）"}
              </span>
            </div>

            <div className="space-y-4">
              {NON_BUYER_TRIGGERS.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[13.5px] font-medium text-[#161615] dark:text-[#EFECE6]">
                        {item.label[lang]}
                      </span>
                      <span className="sm:ml-2.5 block sm:inline text-xs text-[#6B6862] dark:text-[#9B968E]">
                        {item.note[lang]}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        item.highlight
                          ? "text-[#7C2D36] dark:text-[#C05A66] font-medium"
                          : "text-[#161615] dark:text-[#EFECE6]"
                      }`}
                    >
                      {item.score.toFixed(1)} / 5.0
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#D6D1C7]/60 dark:bg-[#2A2926]">
                    <div
                      className={`h-1.5 ${
                        item.highlight
                          ? "bg-[#7C2D36] dark:bg-[#C05A66]"
                          : "bg-[#161615] dark:bg-[#EFECE6]"
                      }`}
                      style={{ width: `${(item.score / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 border-l border-[#7C2D36] dark:border-[#C05A66] pl-4 text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
              {lang === "en"
                ? "Key methodological finding: although non-buyers verbally cite food-additive concerns, culinary restoration and dish complexity (4.6/5.0)—not organic or zero-additive claims (2.6/5.0)—drive actual trial willingness."
                : "核心实证发现：尽管未购人群口头常提及食品添加剂顾虑，但真正促成首次转化的并非“零添加/有机”标签（2.6/5.0），而是近似堂食的风味还原度与家常难以自制的菜品复杂度（同为 4.6/5.0）。"}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
