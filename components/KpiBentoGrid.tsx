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
import metricsData from "@/data/metrics.json";
import { useLanguage } from "./LanguageProvider";

type AccentKey = "crimson" | "emerald" | "gold";

const ACCENT_STYLE: Record<
  AccentKey,
  { badge: string; border: string; hex: string }
> = {
  crimson: {
    badge:
      "text-[#E11D48] dark:text-rose-400 bg-rose-500/10 border-rose-500/20",
    border: "hover:border-rose-500/40",
    hex: "#E11D48",
  },
  emerald: {
    badge:
      "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    border: "hover:border-emerald-500/40",
    hex: "#10B981",
  },
  gold: {
    badge:
      "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    border: "hover:border-amber-500/40",
    hex: "#F59E0B",
  },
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
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 shadow-lg text-xs">
      {label && (
        <div className="font-semibold text-slate-700 dark:text-slate-200">
          {label}
        </div>
      )}
      <div className="font-mono font-bold text-slate-900 dark:text-white">
        {item.name && !label ? `${item.name}: ` : ""}
        {item.value}
        {suffix}
      </div>
    </div>
  );
}

export function KpiBentoGrid() {
  const { lang } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { sectionMeta, kpis } = metricsData;

  return (
    <section
      id="dashboard"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-10 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E11D48] mb-2">
          {sectionMeta.eyebrow[lang]}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
          {sectionMeta.title[lang]}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          {sectionMeta.subtitle[lang]}
        </p>
      </div>

      {/* 4-Card Responsive Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const accent =
            ACCENT_STYLE[(kpi.accent as AccentKey) || "crimson"] ||
            ACCENT_STYLE.crimson;

          return (
            <motion.article
              key={kpi.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className={`glass-panel flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm transition-colors ${accent.border}`}
            >
              <div>
                {/* Top Metric & Delta */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {kpi.value}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-medium text-right ${accent.badge}`}
                  >
                    {kpi.delta[lang]}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                  {kpi.title[lang]}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                  {kpi.description[lang]}
                </p>
              </div>

              {/* Recharts Visualization */}
              <div className="mt-1">
                <div className="h-32 w-full min-w-0">
                  {!mounted ? (
                    <div className="h-full w-full rounded-lg bg-slate-100 dark:bg-slate-800/40 animate-pulse" />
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
                        margin={{ top: 6, right: 4, left: 4, bottom: 0 }}
                      >
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 10, fill: "#94a3b8" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(148,163,184,0.12)" }}
                          content={<ChartTooltip />}
                        />
                        <Bar
                          dataKey="value"
                          fill={accent.hex}
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : kpi.chartType === "donut" ? (
                    <div className="flex h-full items-center gap-3">
                      <div className="h-28 w-28 shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={kpi.data.map((d) => ({
                                name:
                                  lang === "zh" && "nameZh" in d
                                    ? d.nameZh
                                    : "name" in d
                                      ? d.name
                                      : "",
                                value: "value" in d ? d.value : 0,
                                fill: "fill" in d ? d.fill : "#10B981",
                              }))}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={30}
                              outerRadius={46}
                              strokeWidth={0}
                              startAngle={90}
                              endAngle={-270}
                            >
                              {kpi.data.map((entry, i) => (
                                <Cell
                                  key={`cell-${i}`}
                                  fill={
                                    "fill" in entry && entry.fill
                                      ? entry.fill
                                      : "#10B981"
                                  }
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
                              className="h-2.5 w-2.5 rounded-xs shrink-0"
                              style={{
                                backgroundColor:
                                  "fill" in item ? item.fill : "#10B981",
                              }}
                            />
                            <span className="text-slate-600 dark:text-slate-300 leading-tight">
                              {lang === "zh" && "nameZh" in item
                                ? item.nameZh
                                : "name" in item
                                  ? item.name
                                  : ""}
                              :{" "}
                              <strong className="font-mono text-slate-900 dark:text-white">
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
                            id="sparkGold"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#F59E0B"
                              stopOpacity={0.45}
                            />
                            <stop
                              offset="95%"
                              stopColor="#F59E0B"
                              stopOpacity={0.02}
                            />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 10, fill: "#94a3b8" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<ChartTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="index"
                          stroke="#F59E0B"
                          strokeWidth={2.5}
                          fill="url(#sparkGold)"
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
                          width={56}
                          tick={{ fontSize: 10, fill: "#94a3b8" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(148,163,184,0.12)" }}
                          content={<ChartTooltip />}
                        />
                        <Bar
                          dataKey="count"
                          fill="#E11D48"
                          radius={[0, 4, 4, 0]}
                          barSize={14}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Footnote */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-slate-500 dark:text-slate-400">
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
