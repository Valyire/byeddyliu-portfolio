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
import {
  Clock,
  CheckCircle2,
  ArrowRight,
  PieChart as PieIcon,
  BarChart3,
  Layers,
} from "lucide-react";
import playbooksData from "@/data/playbooks.json";
import { useLanguage } from "./LanguageProvider";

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
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-lg text-xs">
      <div className="font-semibold text-slate-900 dark:text-white mb-0.5">
        {d.name}
      </div>
      <div className="font-mono text-slate-600 dark:text-slate-300">
        {d.percent}% · {d.currency}
        {d.amount.toLocaleString()}
      </div>
    </div>
  );
}

export function FunnelShowcase() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"A" | "B">("A");
  const [selectedStepIdx, setSelectedStepIdx] = useState(2); // Default highlight T-5 MQL Gate
  const [selectedFlowIdx, setSelectedFlowIdx] = useState(0);
  const [budgetView, setBudgetView] = useState<"pie" | "bar">("pie");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { sectionMeta, playbookA, playbookB } = playbooksData;
  const activeTimeline = playbookA.timeline[selectedStepIdx] || playbookA.timeline[0];
  const activeFlowNode = playbookB.flowNodes[selectedFlowIdx] || playbookB.flowNodes[0];

  const chartBudgetData = playbookA.budgetAllocation.map((item) => ({
    id: item.id,
    name: item.name[lang],
    percent: item.percent,
    amount: item.amount,
    currency: item.currency,
    color: item.color,
    rationale: item.rationale[lang],
  }));

  return (
    <section
      id="playbooks"
      className="border-y border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0D1322]/60"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        {/* Section Header + Playbook Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F59E0B] mb-2">
              {sectionMeta.eyebrow[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              {sectionMeta.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {sectionMeta.subtitle[lang]}
            </p>
          </div>

          {/* Switcher */}
          <div className="inline-flex flex-col sm:flex-row rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-1 gap-1 self-start">
            <button
              type="button"
              onClick={() => setActiveTab("A")}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all text-left cursor-pointer ${
                activeTab === "A"
                  ? "bg-[#E11D48] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {playbookA.tabLabel[lang]}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("B")}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all text-left cursor-pointer ${
                activeTab === "B"
                  ? "bg-[#E11D48] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Playbook A Intro + KPI Callouts */}
              <div className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {playbookA.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {playbookA.summary[lang]}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
                    {playbookA.kpiCallouts.map((callout, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-4 py-3"
                      >
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {callout.label[lang]}
                        </div>
                        <div className="font-mono text-base sm:text-lg font-bold text-[#E11D48] dark:text-rose-400 my-0.5">
                          {callout.value}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-400">
                          {callout.note[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive T-14 to T+1 Horizontal Timeline */}
              <div className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Clock className="h-4 w-4 text-[#F59E0B]" />
                    <span>
                      {lang === "en"
                        ? "Interactive Sprint Timeline (T-14 → T+1)"
                        : "交互式 15 天推进时间轴（T-14 至 T+1）"}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {lang === "en" ? "Select a milestone" : "点击节点查看 SOP"}
                  </span>
                </div>

                {/* Horizontal Stepper */}
                <div className="overflow-x-auto no-scrollbar pb-2">
                  <div className="grid grid-cols-5 min-w-[640px] gap-3">
                    {playbookA.timeline.map((step, idx) => {
                      const active = idx === selectedStepIdx;
                      return (
                        <button
                          key={step.day}
                          type="button"
                          onClick={() => setSelectedStepIdx(idx)}
                          className={`group relative rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#E11D48] bg-rose-500/10 shadow-sm"
                              : "border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 hover:border-slate-400 dark:hover:border-slate-600"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                                active
                                  ? "bg-[#E11D48] text-white"
                                  : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              {step.day}
                            </span>
                            {idx < playbookA.timeline.length - 1 && (
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                            )}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                            {step.phase[lang]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Timeline Detail */}
                <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-bold text-[#E11D48]">
                      {activeTimeline.day}
                    </span>
                    <span className="text-slate-400">·</span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {activeTimeline.title[lang]}
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
                    {activeTimeline.detail[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeTimeline.deliverables[lang].map((deliv) => (
                      <span
                        key={deliv}
                        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Budget Allocation Recharts Module */}
              <div className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {playbookA.totalBudgetLabel[lang]}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === "en"
                        ? "55% Intent Capture · 30% Geo Feed · 15% Day-4 Dynamic Scaling"
                        : "55% 搜索高意图拦截 · 30% 地理围栏信息流 · 15% 第4天赛马机动预算"}
                    </p>
                  </div>

                  {/* Pie / Bar Chart Toggle */}
                  <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-0.5 self-start">
                    <button
                      type="button"
                      onClick={() => setBudgetView("pie")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        budgetView === "pie"
                          ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      <PieIcon className="h-3.5 w-3.5" />
                      <span>{lang === "en" ? "Donut" : "环形图"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBudgetView("bar")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        budgetView === "bar"
                          ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      <BarChart3 className="h-3.5 w-3.5" />
                      <span>{lang === "en" ? "Bar" : "柱状图"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Chart Container */}
                  <div className="lg:col-span-5 h-64 w-full min-w-0">
                    {!mounted ? (
                      <div className="h-full w-full rounded-xl bg-slate-100 dark:bg-slate-800/40 animate-pulse" />
                    ) : budgetView === "pie" ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartBudgetData}
                            dataKey="percent"
                            nameKey="name"
                            innerRadius={56}
                            outerRadius={92}
                            paddingAngle={3}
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
                            tick={{ fontSize: 11, fill: "#94a3b8" }}
                          />
                          <YAxis
                            type="category"
                            dataKey="name"
                            width={130}
                            tick={{ fontSize: 11, fill: "#94a3b8" }}
                          />
                          <Tooltip content={<BudgetTooltip />} />
                          <Bar dataKey="percent" radius={[0, 6, 6, 0]} barSize={24}>
                            {chartBudgetData.map((entry) => (
                              <Cell key={entry.id} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>

                  {/* Rationale Cards */}
                  <div className="lg:col-span-7 space-y-3">
                    {chartBudgetData.map((tranche) => (
                      <div
                        key={tranche.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/70 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-3 w-3 rounded-xs shrink-0"
                              style={{ backgroundColor: tranche.color }}
                            />
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">
                              {tranche.name}
                            </span>
                          </div>
                          <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                            {tranche.percent}% · {tranche.currency}
                            {tranche.amount.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {playbookB.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl mb-6">
                  {playbookB.summary[lang]}
                </p>

                {/* Interactive 5-Node Flow */}
                <div className="overflow-x-auto no-scrollbar pb-2">
                  <div className="grid grid-cols-5 min-w-[700px] gap-3">
                    {playbookB.flowNodes.map((node, idx) => {
                      const active = idx === selectedFlowIdx;
                      return (
                        <button
                          key={node.step}
                          type="button"
                          onClick={() => setSelectedFlowIdx(idx)}
                          className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#F59E0B] bg-amber-500/10 shadow-sm"
                              : "border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 hover:border-slate-400 dark:hover:border-slate-600"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs font-bold text-[#F59E0B]">
                              {node.step} · {node.tag[lang]}
                            </span>
                            {idx < playbookB.flowNodes.length - 1 && (
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                            )}
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mb-1">
                            {node.title[lang]}
                          </div>
                          <div className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            {node.metric}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Flow Node Detail */}
                <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[#F59E0B]" />
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {activeFlowNode.step} · {activeFlowNode.title[lang]}
                      </h4>
                    </div>
                    <span className="rounded-md bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {activeFlowNode.metric}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
                    {activeFlowNode.description[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeFlowNode.mechanisms[lang].map((mech) => (
                      <span
                        key={mech}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                        {mech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
