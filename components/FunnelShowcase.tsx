"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ArrowRight, PieChart as PieIcon, BarChart3 } from "lucide-react";
import playbooksData from "@/data/playbooks.json";
import { useLanguage } from "./LanguageProvider";

const BUDGET_PALETTE = ["#7C2D36", "#8C7A6B", "#4F6D60"];

function BudgetTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{
    payload?: { name: string; percent: number; amount: number; currency: string };
  }>;
}) {
  if (!active || !payload || !payload[0]?.payload) return null;
  const d = payload[0].payload;
  return (
    <div className="border border-[var(--hairline)] bg-[#FAF9F6] dark:bg-[#1A1917] px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-[#161615] dark:text-[#EFECE6] mb-0.5">
        {d.name}
      </div>
      <div className="font-mono text-[#6B6862] dark:text-[#9B968E]">
        {d.percent}% · {d.currency}
        {d.amount.toLocaleString()}
      </div>
    </div>
  );
}

export function FunnelShowcase() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"A" | "B">("A");
  const [selectedStepIdx, setSelectedStepIdx] = useState(2);
  const [selectedFlowIdx, setSelectedFlowIdx] = useState(0);
  const [budgetView, setBudgetView] = useState<"pie" | "bar">("pie");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { sectionMeta, playbookA, playbookB } = playbooksData;
  const activeTimeline =
    playbookA.timeline[selectedStepIdx] || playbookA.timeline[0];
  const activeFlowNode =
    playbookB.flowNodes[selectedFlowIdx] || playbookB.flowNodes[0];

  const chartBudgetData = playbookA.budgetAllocation.map((item, idx) => ({
    id: item.id,
    name: item.name[lang],
    percent: item.percent,
    amount: item.amount,
    currency: item.currency,
    color: BUDGET_PALETTE[idx % BUDGET_PALETTE.length],
    rationale: item.rationale[lang],
  }));

  return (
    <section
      id="playbooks"
      className="border-y border-[var(--hairline)] bg-[#ECE8E0] dark:bg-[#181715]"
    >
      <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-10">
        {/* Section Header + Underline Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[var(--hairline)] mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C2D36] dark:text-[#C05A66] mb-3">
              <span>02 /</span>
              <span>{sectionMeta.eyebrow[lang]}</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#161615] dark:text-[#EFECE6] mb-3">
              {sectionMeta.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6862] dark:text-[#9B968E]">
              {sectionMeta.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setActiveTab("A")}
              className={`pb-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                activeTab === "A"
                  ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6]"
                  : "border-transparent text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
              }`}
            >
              {playbookA.tabLabel[lang]}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("B")}
              className={`pb-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                activeTab === "B"
                  ? "border-[#7C2D36] dark:border-[#C05A66] text-[#161615] dark:text-[#EFECE6]"
                  : "border-transparent text-[#6B6862] dark:text-[#9B968E] hover:text-[#161615] dark:hover:text-[#EFECE6]"
              }`}
            >
              {playbookB.tabLabel[lang]}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "A" ? (
            <motion.div
              key="playbook-a"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-14"
            >
              {/* Playbook A Monograph Header & Callouts */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-3">
                    {playbookA.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                    {playbookA.summary[lang]}
                  </p>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 border border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] bg-[#FAF9F6]/70 dark:bg-[#111110]/60">
                  {playbookA.kpiCallouts.map((callout, i) => (
                    <div key={i} className="p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B6862] dark:text-[#9B968E]">
                        {callout.label[lang]}
                      </div>
                      <div className="font-editorial text-2xl sm:text-3xl text-[#7C2D36] dark:text-[#C05A66] my-1">
                        {callout.value}
                      </div>
                      <div className="text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                        {callout.note[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive T-14 to T+1 Horizontal Timeline */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#161615] dark:text-[#EFECE6]">
                    {lang === "en"
                      ? "Sprint Sequence · T-14 to T+1"
                      : "15 天推进时序 · T-14 至 T+1"}
                  </span>
                  <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                    {lang === "en" ? "Select milestone" : "点击查看阶段详述"}
                  </span>
                </div>

                <div className="overflow-x-auto no-scrollbar">
                  <div className="grid grid-cols-5 min-w-[660px] border border-[var(--hairline)] divide-x divide-[var(--hairline)] bg-[#FAF9F6]/60 dark:bg-[#111110]/50">
                    {playbookA.timeline.map((step, idx) => {
                      const active = idx === selectedStepIdx;
                      return (
                        <button
                          key={step.day}
                          type="button"
                          onClick={() => setSelectedStepIdx(idx)}
                          className={`p-4 text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-[#7C2D36] text-[#F5F3EE] dark:bg-[#C05A66] dark:text-[#111110]"
                              : "hover:bg-[#F5F3EE] dark:hover:bg-[#1A1917] text-[#161615] dark:text-[#EFECE6]"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs font-medium">
                              {step.day}
                            </span>
                            {idx < playbookA.timeline.length - 1 && (
                              <ArrowRight className="h-3 w-3 opacity-50" />
                            )}
                          </div>
                          <div className="text-xs font-medium leading-snug">
                            {step.phase[lang]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-x border-b border-[var(--hairline)] bg-[#FAF9F6]/90 dark:bg-[#111110]/80 p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <span className="font-mono text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
                      {activeTimeline.day}
                    </span>
                    <h4 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                      {activeTimeline.title[lang]}
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E] max-w-3xl mb-5">
                    {activeTimeline.detail[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeTimeline.deliverables[lang].map((deliv) => (
                      <span
                        key={deliv}
                        className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[11px] text-[#161615] dark:text-[#EFECE6]"
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Budget Allocation Recharts Module */}
              <div className="pt-4 border-t border-[var(--hairline)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <h4 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                      {playbookA.totalBudgetLabel[lang]}
                    </h4>
                    <p className="text-xs text-[#6B6862] dark:text-[#9B968E] mt-1">
                      {lang === "en"
                        ? "55% Intent Capture · 30% Geo Feed · 15% Day-4 Dynamic Scaling"
                        : "55% 搜索高意图拦截 · 30% 地理围栏信息流 · 15% 第4天赛马机动预算"}
                    </p>
                  </div>

                  <div className="inline-flex rounded-full border border-[var(--hairline)] p-0.5 self-start">
                    <button
                      type="button"
                      onClick={() => setBudgetView("pie")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs cursor-pointer ${
                        budgetView === "pie"
                          ? "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110]"
                          : "text-[#6B6862] dark:text-[#9B968E]"
                      }`}
                    >
                      <PieIcon className="h-3 w-3" />
                      <span>{lang === "en" ? "Ring" : "环形图"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBudgetView("bar")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs cursor-pointer ${
                        budgetView === "bar"
                          ? "bg-[#161615] text-[#F5F3EE] dark:bg-[#EFECE6] dark:text-[#111110]"
                          : "text-[#6B6862] dark:text-[#9B968E]"
                      }`}
                    >
                      <BarChart3 className="h-3 w-3" />
                      <span>{lang === "en" ? "Bar" : "柱状图"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 h-64 w-full min-w-0">
                    {!mounted ? (
                      <div className="h-full w-full bg-[#FAF9F6]/50 dark:bg-[#111110]/40 animate-pulse" />
                    ) : budgetView === "pie" ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartBudgetData}
                            dataKey="percent"
                            nameKey="name"
                            innerRadius={58}
                            outerRadius={92}
                            paddingAngle={2}
                            strokeWidth={0}
                          >
                            {chartBudgetData.map((entry) => (
                              <Cell key={entry.id} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip content={<BudgetTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={chartBudgetData}
                          layout="vertical"
                          margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
                        >
                          <XAxis
                            type="number"
                            domain={[0, 65]}
                            tickFormatter={(v) => `${v}%`}
                            tick={{ fontSize: 11, fill: "#6B6862" }}
                          />
                          <YAxis
                            type="category"
                            dataKey="name"
                            width={130}
                            tick={{ fontSize: 11, fill: "#6B6862" }}
                          />
                          <Tooltip content={<BudgetTooltip />} />
                          <Bar dataKey="percent" radius={[0, 3, 3, 0]} barSize={22}>
                            {chartBudgetData.map((entry) => (
                              <Cell key={entry.id} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>

                  <div className="lg:col-span-7 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                    {chartBudgetData.map((tranche) => (
                      <div key={tranche.id} className="py-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: tranche.color }}
                            />
                            <span className="text-sm font-semibold text-[#161615] dark:text-[#EFECE6]">
                              {tranche.name}
                            </span>
                          </div>
                          <span className="font-mono text-sm font-medium text-[#161615] dark:text-[#EFECE6]">
                            {tranche.percent}% · {tranche.currency}
                            {tranche.amount.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E] pl-5">
                          {tranche.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="playbook-b"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#161615] dark:text-[#EFECE6] mb-2">
                  {playbookB.title[lang]}
                </h3>
                <p className="text-sm text-[#6B6862] dark:text-[#9B968E] max-w-3xl">
                  {playbookB.summary[lang]}
                </p>
              </div>

              <div className="overflow-x-auto no-scrollbar">
                <div className="grid grid-cols-5 min-w-[700px] border border-[var(--hairline)] divide-x divide-[var(--hairline)] bg-[#FAF9F6]/60 dark:bg-[#111110]/50">
                  {playbookB.flowNodes.map((node, idx) => {
                    const active = idx === selectedFlowIdx;
                    return (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setSelectedFlowIdx(idx)}
                        className={`p-4 text-left transition-colors cursor-pointer ${
                          active
                            ? "bg-[#7C2D36] text-[#F5F3EE] dark:bg-[#C05A66] dark:text-[#111110]"
                            : "hover:bg-[#F5F3EE] dark:hover:bg-[#1A1917] text-[#161615] dark:text-[#EFECE6]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2 font-mono text-[10px] tracking-wider opacity-80">
                          <span>
                            {node.step} · {node.tag[lang]}
                          </span>
                          {idx < playbookB.flowNodes.length - 1 && (
                            <ArrowRight className="h-3 w-3" />
                          )}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold mb-1">
                          {node.title[lang]}
                        </div>
                        <div className="font-mono text-[11px] opacity-80">
                          {node.metric}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border border-[var(--hairline)] bg-[#FAF9F6]/90 dark:bg-[#111110]/80 p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h4 className="font-editorial text-2xl text-[#161615] dark:text-[#EFECE6]">
                    {activeFlowNode.step} · {activeFlowNode.title[lang]}
                  </h4>
                  <span className="font-mono text-xs text-[#7C2D36] dark:text-[#C05A66]">
                    {activeFlowNode.metric}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#6B6862] dark:text-[#9B968E] max-w-3xl mb-5">
                  {activeFlowNode.description[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeFlowNode.mechanisms[lang].map((mech) => (
                    <span
                      key={mech}
                      className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[11px] text-[#161615] dark:text-[#EFECE6]"
                    >
                      {mech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
