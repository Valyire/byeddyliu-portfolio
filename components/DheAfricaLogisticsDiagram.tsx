"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

export function DheAfricaLogisticsDiagram() {
  const { lang } = useLanguage();

  const stages = [
    {
      index: "01",
      tag: lang === "en" ? "Community Origin" : "社区缘起",
      title:
        lang === "en"
          ? "Davis Gathering & Brick Seminar"
          : "社区结识与学会实践化",
      entities:
        lang === "en"
          ? "Dr. Adelard Lilimo · DHEAfrica · UC Davis Brick Seminar"
          : "Dr. Adelard Lilimo · DHEAfrica · UC Davis Brick Seminar",
      detail:
        lang === "en"
          ? "Met Dr. Adelard Lilimo at a local Davis church gathering and expanded UC Davis Brick Seminar beyond classroom discussions into tangible civic logistics."
          : "在戴维斯本地教堂聚会结识 DHEAfrica 创始人 Dr. Adelard Lilimo，推动 Brick Seminar 从课堂学术讨论延展至落地跨国协作。",
    },
    {
      index: "02",
      tag: lang === "en" ? "Needs-vs-Stock Audit" : "需求库存比对",
      title:
        lang === "en"
          ? "Inventory & Spec Reconciliation"
          : "缺口核查与先期盘点",
      entities:
        lang === "en"
          ? "Partner Congolese Clinics ↔ Existing DHEAfrica Stock"
          : "刚果合作医疗机构 ↔ DHEAfrica 现有仓储库存",
      detail:
        lang === "en"
          ? "Systematically cross-checked Congolese medical clinic requests against existing stock to filter out redundant or incompatible donations before fundraising."
          : "在启动筹资与校内募集前，对照刚果医院实需逐项排查 Dr. Lilimo 现有库存，预先剔除重复或电压制式不适配品项。",
    },
    {
      index: "03",
      tag: lang === "en" ? "4 Channels + 3 Entities" : "四渠道动员与校内调拨",
      title:
        lang === "en"
          ? "Grassroots & Campus Mobilization"
          : "基层社区与校园三机构联动",
      entities:
        lang === "en"
          ? "On-Campus Tabling · WeChat · Church Sundays · Davis Farmers Market + ASUCD · Student Health · AggieSurplus"
          : "校园摆摊 · 微信社群 · 教堂周日 · Davis 农贸市场 + ASUCD · 校医院 · AggieSurplus",
      detail:
        lang === "en"
          ? "Sustained multi-month outreach across four Davis grassroots channels paired with formal institutional sourcing from three UC Davis offices."
          : "历时数月通过四大戴维斯本地渠道持续动员，并对接学生会、校医院及 AggieSurplus 完成校产闲置临床设备合规调拨。",
    },
    {
      index: "04",
      tag: lang === "en" ? "Cross-Border Freight" : "集拼货运交付",
      title:
        lang === "en"
          ? "Freight Consolidation & Delivery"
          : "货代并柜清关与交付",
      entities:
        lang === "en"
          ? "Customs Manifests · Freight Forwarders → Congolese Institutions"
          : "HS 海关清单 · 国际货代 → 刚果合作医疗机构",
      detail:
        lang === "en"
          ? "Coordinated freight forwarders with Dr. Lilimo to consolidate campus-sourced equipment alongside DHEAfrica's shipment for delivery to Congolese medical institutions."
          : "协同国际货代核对资产核销批件与免税清单，将校园筹集设备并入 DHEAfrica 主航次集拼发运并交付至刚果合作医疗机构。",
    },
  ];

  return (
    <figure className="my-12 border-y border-[var(--hairline)]">
      <div className="py-5 border-b border-[var(--hairline)] flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
          {lang === "en"
            ? "Four-Stage Community Mobilization & Medical Supply Chain"
            : "四阶段社区动员与跨国医疗物资供应链架构"}
        </figcaption>
        <span className="font-mono text-[11px] text-[#6B6862] dark:text-[#9B968E]">
          Davis, CA ↔ Republic of the Congo
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
        {stages.map((s) => (
          <div
            key={s.index}
            className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                {s.index}
              </span>
              <span className="text-[11px] text-[#6B6862] dark:text-[#9B968E]">
                {s.tag}
              </span>
            </div>
            <h3 className="font-editorial text-xl text-[#161615] dark:text-[#EFECE6] leading-snug">
              {s.title}
            </h3>
            <div className="text-[11px] font-medium text-[#161615]/80 dark:text-[#EFECE6]/80 leading-relaxed">
              {s.entities}
            </div>
            <p className="text-[13px] leading-[1.7] text-[#6B6862] dark:text-[#9B968E]">
              {s.detail}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}
