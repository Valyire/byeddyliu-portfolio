"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

export function DheAfricaLogisticsDiagram() {
  const { lang } = useLanguage();

  const stages = [
    {
      index: "01",
      tag: lang === "en" ? "Receiving Criteria" : "受援标准前置",
      title:
        lang === "en"
          ? "Partner Clinics & Spec Check"
          : "受援机构需求与技术校核",
      entities:
        lang === "en"
          ? "Dr. Adelard Lilimo · Partner Congolese Medical Institutions"
          : "Dr. Adelard Lilimo · 刚果合作医疗机构",
      detail:
        lang === "en"
          ? "Confirm local voltage compatibility, consumable shelf-life rules, and non-commercial port exemption criteria before collecting campus pledges."
          : "在校园认捐启动前先行确认受援诊所供电制式、耗材效期约束及目的港非商业捐赠免税准入标准。",
    },
    {
      index: "02",
      tag: lang === "en" ? "Campus & Community" : "多方协同募集",
      title:
        lang === "en"
          ? "UC Davis & Local Mobilization"
          : "戴维斯校内机构与教堂动员",
      entities:
        lang === "en"
          ? "Brick Seminar · ASUCD · Student Health · AggieSurplus · Local Churches"
          : "Brick Seminar · 学生会 (ASUCD) · 校医院 · AggieSurplus · 本地教堂",
      detail:
        lang === "en"
          ? "Consolidate surplus clinical hardware from university offices alongside student-club sorting and local church community drives."
          : "将校医院与校产余物处（AggieSurplus）的合规调拨器械，与学生社团及本地教堂的社区募集包材汇入同一收集点。",
    },
    {
      index: "03",
      tag: lang === "en" ? "Audit & Clearance" : "单证与合规对账",
      title:
        lang === "en"
          ? "Manifest & HS Reconciliation"
          : "1:1 资产核销与海关清关清单",
      entities:
        lang === "en"
          ? "University Write-Offs · HS Codes · EN/FR Donor Affidavits"
          : "校产核销批件 · HS 税则归类 · 英法双语非商业声明",
      detail:
        lang === "en"
          ? "Match every campus write-off tag 1:1 against unified packing lists, HS tariff classifications, and bilingual customs affidavits."
          : "使大学资产核销记录、标准化装箱单及英文/法文非商业捐赠免税证明逐条对应，压缩目的港滞留风险。",
    },
    {
      index: "04",
      tag: lang === "en" ? "Cross-Border Freight" : "跨境集拼交付",
      title:
        lang === "en"
          ? "Consolidated Maritime Handover"
          : "戴维斯集拼出境与诊所接收",
      entities:
        lang === "en"
          ? "Davis Staging → Customs Clearance → Republic of the Congo"
          : "戴维斯统一装柜 → 国际口岸放行 → 刚果合作医疗机构",
      detail:
        lang === "en"
          ? "Dispatch screened, palletized medical equipment along a single auditable outbound schedule directly to partner health facilities."
          : "将已完成筛选与防损打包的医疗物资按单一可追溯清单集拼发运，交付至刚果合作医疗机构投入使用。",
    },
  ];

  return (
    <figure className="my-12 border-y border-[var(--hairline)]">
      <div className="py-5 border-b border-[var(--hairline)] flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="font-editorial text-xl sm:text-2xl text-[#161615] dark:text-[#EFECE6]">
          {lang === "en"
            ? "Surplus Medical Supply-Chain Workflow"
            : "跨国医疗盈余物资供应链协同流程"}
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
