"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ArrowUpRight, FileDown, Mail, Linkedin } from "lucide-react";
import metricsData from "@/data/metrics.json";
import { siteConfig } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PhoneReveal } from "./PhoneReveal";

type AccentKey = "crimson" | "emerald" | "gold";

const EDITORIAL_INK: Record<AccentKey, string> = {
  crimson: "#7C2D36",
  emerald: "#4F6D60",
  gold: "#8C7A6B",
};

function ChartTooltip({
  active,
  payload,
  label,
  suffix = "",
}: {
  active?: boolean;
  payload?: Array<{ value?: number | string; name?: string }>;
  label?: string;
  suffix?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <div className="border border-[var(--hairline)] bg-[#FAF9F6] dark:bg-[#1A1917] px-2.5 py-1.5 text-xs shadow-sm">
      {label && (
        <div className="font-medium text-[#6B6862] dark:text-[#9B968E]">
          {label}
        </div>
      )}
      <div className="font-mono font-medium text-[#161615] dark:text-[#EFECE6]">
        {item.name && !label ? `${item.name}: ` : ""}
        {item.value}
        {suffix}
      </div>
    </div>
  );
}

export function KpiBentoGrid() {
  const { lang, openContactModal } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { sectionMeta, kpis } = metricsData;

  return (
    <section
      id="dashboard"
      className="mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-10"
    >
      {/* Editorial Profile Masthead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--hairline)]">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66]">
            <span>01 /</span>
            <span>{sectionMeta.eyebrow[lang]}</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-[#161615] dark:text-[#EFECE6]">
            {siteConfig.person.heroHeadline[lang]}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#6B6862] dark:text-[#9B968E] max-w-2xl">
            {siteConfig.person.heroSubheadline[lang]}
          </p>

          <p className="text-xs sm:text-sm font-medium text-[#161615] dark:text-[#EFECE6]/90">
            {siteConfig.person.positioning[lang]}
          </p>
        </div>

        {/* Right Dossier Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-[var(--hairline)] lg:pl-10">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--hairline)]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en" ? "Status" : "当前状态"}
              </span>
              <span className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
                {siteConfig.person.statusPill[lang]}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--hairline)]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E]">
                {lang === "en" ? "Geography" : "工作区域"}
              </span>
              <span className="text-xs text-[#161615] dark:text-[#EFECE6]">
                {siteConfig.person.locationTag[lang]}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {siteConfig.person.credentials[lang].map((cred) => (
                <span
                  key={cred}
                  className="rounded-full border border-[var(--hairline)] px-3 py-1 text-[11px] text-[#6B6862] dark:text-[#9B968E]"
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>

          {/* Actions & Direct Contact Row */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openContactModal("track-a")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#161615] dark:bg-[#EFECE6] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F5F3EE] dark:text-[#111110] hover:bg-[#7C2D36] dark:hover:bg-[#C05A66] dark:hover:text-white transition-colors cursor-pointer"
              >
                <span>
                  {lang === "en" ? "Engage / Advisory" : "发起合作 / 面试"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={
                  lang === "en"
                    ? siteConfig.downloads.cvEnUrl
                    : siteConfig.downloads.cvZhUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-4 py-2.5 text-xs font-medium text-[#161615] dark:text-[#EFECE6] hover:border-[#7C2D36] dark:hover:border-[#C05A66] transition-colors"
              >
                <FileDown className="h-3.5 w-3.5 text-[#7C2D36] dark:text-[#C05A66]" />
                <span>
                  {lang === "en" ? "Curriculum Vitae" : "下载中文简历"}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={`mailto:${siteConfig.contacts.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1.5 text-xs font-mono text-[#161615] dark:text-[#EFECE6] hover:border-[#7C2D36] dark:hover:border-[#C05A66] transition-colors"
              >
                <Mail className="h-3 w-3 text-[#7C2D36] dark:text-[#C05A66]" />
                <span>{siteConfig.contacts.email}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contacts.secondaryEmail}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1.5 text-xs font-mono text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6] transition-colors"
              >
                <span>{siteConfig.contacts.secondaryEmail}</span>
              </a>
              <a
                href={siteConfig.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1.5 text-xs font-mono text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6] transition-colors"
              >
                <Linkedin className="h-3 w-3" />
                <span>{siteConfig.contacts.linkedinLabel}</span>
              </a>
              <PhoneReveal
                label={siteConfig.contacts.phones.cn.label}
                parts={siteConfig.contacts.phones.cn.parts}
                compact
              />
              <PhoneReveal
                label={siteConfig.contacts.phones.us.label}
                parts={siteConfig.contacts.phones.us.parts}
                compact
              />
            </div>
          </div>
        </div>
      </div>

      {/* Telemetry Ledger Intro */}
      <div className="pt-16 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6]">
            {sectionMeta.title[lang]}
          </h3>
          <p className="text-xs sm:text-sm text-[#6B6862] dark:text-[#9B968E] mt-1 max-w-2xl">
            {sectionMeta.subtitle[lang]}
          </p>
        </div>
      </div>

      {/* 4-Column Hairline Architectural Telemetry Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border-y border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
        {kpis.map((kpi, idx) => {
          const strokeHex =
            EDITORIAL_INK[(kpi.accent as AccentKey) || "crimson"] ||
            EDITORIAL_INK.crimson;

          return (
            <motion.article
              key={kpi.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between py-7 px-2 sm:px-6 first:pl-0 last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#6B6862] dark:text-[#9B968E]">
                    0{idx + 1} / KPI
                  </span>
                  <span className="text-[11px] font-medium text-[#7C2D36] dark:text-[#C05A66] text-right">
                    {kpi.delta[lang]}
                  </span>
                </div>

                <div className="font-editorial text-5xl sm:text-6xl tracking-tight text-[#161615] dark:text-[#EFECE6] mb-3">
                  {kpi.value}
                </div>

                <h4 className="text-sm font-semibold text-[#161615] dark:text-[#EFECE6] mb-1.5">
                  {kpi.title[lang]}
                </h4>
                <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E] mb-5">
                  {kpi.description[lang]}
                </p>
              </div>

              {/* Editorial Recharts Visualization */}
              <div>
                <div className="h-32 w-full min-w-0">
                  {!mounted ? (
                    <div className="h-full w-full bg-[#ECE8E0]/60 dark:bg-[#1A1917] animate-pulse" />
                  ) : kpi.chartType === "bar" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={kpi.data.map((d) => ({
                          name:
                            lang === "zh" && "labelZh" in d
                              ? d.labelZh
                              : "label" in d
                                ? d.label
                                : "",
                          value: "value" in d ? d.value : 0,
                        }))}
                        margin={{ top: 6, right: 2, left: 2, bottom: 0 }}
                      >
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 10, fill: "#6B6862" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(22,22,21,0.06)" }}
                          content={<ChartTooltip />}
                        />
                        <Bar
                          dataKey="value"
                          fill={strokeHex}
                          radius={[2, 2, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : kpi.chartType === "donut" ? (
                    <div className="flex h-full items-center gap-3">
                      <div className="h-28 w-28 shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={kpi.data.map((d, i) => ({
                                name:
                                  lang === "zh" && "nameZh" in d
                                    ? d.nameZh
                                    : "name" in d
                                      ? d.name
                                      : "",
                                value: "value" in d ? d.value : 0,
                                fill: i === 0 ? "#4F6D60" : "#D5CFC4",
                              }))}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={30}
                              outerRadius={44}
                              strokeWidth={0}
                              startAngle={90}
                              endAngle={-270}
                            >
                              {kpi.data.map((_, i) => (
                                <Cell
                                  key={`cell-${i}`}
                                  fill={i === 0 ? "#4F6D60" : "#D5CFC4"}
                                />
                              ))}
                            </Pie>
                            <Tooltip content={<ChartTooltip suffix="%" />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        {kpi.data.map((item, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full shrink-0"
                              style={{
                                backgroundColor:
                                  i === 0 ? "#4F6D60" : "#D5CFC4",
                              }}
                            />
                            <span className="text-[#6B6862] dark:text-[#9B968E] leading-tight">
                              {lang === "zh" && "nameZh" in item
                                ? item.nameZh
                                : "name" in item
                                  ? item.name
                                  : ""}
                              :{" "}
                              <strong className="font-mono text-[#161615] dark:text-[#EFECE6]">
                                {"value" in item ? item.value : 0}%
                              </strong>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : kpi.chartType === "sparkline" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={kpi.data.map((d) => ({
                          name:
                            lang === "zh" && "periodZh" in d
                              ? d.periodZh
                              : "period" in d
                                ? d.period
                                : "",
                          index: "index" in d ? d.index : 0,
                        }))}
                        margin={{ top: 8, right: 6, left: 6, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id="sparkEditorial"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#7C2D36"
                              stopOpacity={0.28}
                            />
                            <stop
                              offset="95%"
                              stopColor="#7C2D36"
                              stopOpacity={0.02}
                            />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 10, fill: "#6B6862" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<ChartTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="index"
                          stroke="#7C2D36"
                          strokeWidth={2}
                          fill="url(#sparkEditorial)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        layout="vertical"
                        data={kpi.data.map((d) => ({
                          stage:
                            lang === "zh" && "stageZh" in d
                              ? d.stageZh
                              : "stage" in d
                                ? d.stage
                                : "",
                          count: "count" in d ? d.count : 0,
                        }))}
                        margin={{ top: 4, right: 12, left: 6, bottom: 0 }}
                      >
                        <XAxis type="number" hide />
                        <YAxis
                          type="category"
                          dataKey="stage"
                          width={58}
                          tick={{ fontSize: 10, fill: "#6B6862" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(22,22,21,0.06)" }}
                          content={<ChartTooltip />}
                        />
                        <Bar
                          dataKey="count"
                          fill="#7C2D36"
                          radius={[0, 2, 2, 0]}
                          barSize={12}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-[var(--hairline)] font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                  {kpi.footnote[lang]}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
