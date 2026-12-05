"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { UCIRCLE_GALLERY_IMAGES } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade } from "./EditorialMotion";
import { CaseGallery, CaseMetadataBar } from "./EditorialCasePrimitives";
import { UcircleSystemDiagram } from "./UcircleSystemDiagram";

export function UcircleDetailView() {
  const { lang } = useLanguage();

  const meta = {
    role: {
      en: "Co-Founder & Equity Partner",
      zh: "联合创始人兼权益合伙人",
    },
    period: "2023 – Present (Active Ops 2023–2025)",
    location: {
      en: "7 US Campuses & UK G5 (UCL)",
      zh: "美国 7 所高校及英国伦敦大学学院 (UCL)",
    },
    methods: {
      en: [
        "WeChat Mini-Program",
        ".edu/.ac.uk Auth Gate",
        '"4+2" Ops Matrix',
        "Zero-CAC Search SEO",
        "LBS Merchant Cards",
      ],
      zh: [
        "微信小程序产品",
        "学术邮箱实名鉴权",
        "“4+2”社群 SOP",
        "自然搜索增长",
        "LBS 本地商户会员卡",
      ],
    },
  };

  const marginNotes = [
    {
      label: { en: "Corporate Entity", zh: "运营主体" },
      text: {
        en: "Hangzhou Quan'an Technology Ltd. (Ucircle Cross-Border Campus Platform).",
        zh: "杭州全岸科技有限公司（Ucircle 跨境校园平台）。",
      },
    },
    {
      label: { en: "Traffic Audit", zh: "流量来源" },
      text: {
        en: "97.41% organic discovery across WeChat Official Account (73.58%), Search (23.83%), and Video Channels (2.59%), timed to Pass Time and July housing waves.",
        zh: "97.41% 流量源于微信自然发现：公众号 73.58%、搜一搜 23.83%、视频号 2.59%，集中对应选课季与 7 月租房波峰。",
      },
    },
    {
      label: { en: "Status (Aug 2025)", zh: "归档时间线" },
      text: {
        en: "Archived the standalone Mini-Program in August 2025 following a unit-economics review; preserved standardized ops SOPs and continuing shareholder advisory.",
        zh: "2025 年 8 月完成单位经济核算后主动归档独立小程序，保留模块化运营 SOP 并延续股东顾问身份。",
      },
    },
  ];

  return (
    <PageFade className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="pb-6 border-b border-[var(--hairline)] mb-10">
        <Link
          href="/ventures"
          className="inline-flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9B968E] hover:text-[#7C2D36] dark:hover:text-[#C05A66] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Ventures" : "返回商业实践总览"}</span>
        </Link>
      </div>

      <header className="max-w-3xl mb-10">
        <p className="text-xs text-[#7C2D36] dark:text-[#C05A66] mb-3">
          {lang === "en"
            ? "Hangzhou Quan'an Technology Ltd. (Ucircle) · Founder Retrospective"
            : "杭州全岸科技（Ucircle）· 联合创始人复盘"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Ucircle Cross-Border Campus Network: Architecture & Strategic Sunset"
            : "Ucircle 跨境高校社区：架构设计、自然增长与 2025 年归档复盘"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Scaling a verified student ecosystem to 15,000+ accounts across seven US campuses and UCL on zero paid ad spend—and the August 2025 unit-economics review that led to winding down the standalone Mini-Program."
            : "在零付费广告投入下将实名校园网络拓展至美英八校 15,000+ 学生，并于 2025 年 8 月基于单位经济核算主动归档独立小程序的一手记录。"}
        </p>
      </header>

      <CaseMetadataBar
        role={meta.role}
        period={meta.period}
        location={meta.location}
        methods={meta.methods}
      />

      {/* Key Scale Figures Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] mb-14">
        <div className="py-5 sm:pr-6">
          <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
            15,000+
          </div>
          <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Verified .edu / .ac.uk campus users across 8 schools"
              : "美英 8 校累计学术邮箱实名认证学生"}
          </div>
        </div>
        <div className="py-5 sm:px-6">
          <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
            97.41%
          </div>
          <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Organic WeChat discovery mix (0% paid ad dependency)"
              : "微信端自然流量占比（无付费买量）"}
          </div>
        </div>
        <div className="py-5 sm:pl-6">
          <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
            100+
          </div>
          <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Boston & London local merchants + £3/yr CSSA cards"
              : "波士顿与伦敦合作商户及 £3/年数字学联卡"}
          </div>
        </div>
      </div>

      {/* Main Long-Form Founder Retrospective + Right Margin Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8 min-w-0">
          {/* Section 1: Opening & Fragmented Campus Pain Points */}
          <div className="max-w-[68ch] space-y-5">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "01. Fragmented Groups & The Student Union Gap"
                : "01. 碎片化微信群与学联数字化缺口"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Before arriving in California, Boston, or London, overseas Chinese students relied on fragmented WeChat groups for course registration (Pass Time), housing subleases, second-hand trading, parcel forwarding, and peer Q&A. Open chat groups were routinely overrun by commercial spam accounts."
                : "赴美或赴英就读之前，中国留学生长期依靠分散的微信群处理选课（Pass Time）、租房转租、二手闲置、海外转运与校内互助；由于缺乏身份过滤，公开群聊通常在一个学期内便被商业广告账号占满。"}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Student unions (CSSAs) faced a parallel administrative bottleneck: they lacked lightweight tools to verify student status against university domains, organize more than 100 course-specific groups per campus, and digitize local merchant discounts beyond physical cards."
                : "海外高校中国学联（CSSA）也面临相应的管理瓶颈：缺乏轻量化软件工具来自动核验在校生邮箱、管理单校上百个按课程划分的互助群组，并将周边商户优惠纳入可核销的线上目录。"}
            </p>
          </div>

          {/* Bespoke Visual Component 1: 3-Layer System Diagram */}
          <UcircleSystemDiagram />

          {/* Section 2: August 2025 Unit Economics Review & Strategic Sunset */}
          <div className="max-w-[68ch]">
            <section className="my-10 border-l-2 border-[#7C2D36] dark:border-[#C05A66] pl-6 py-1 space-y-4">
              <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
                {lang === "en"
                  ? "02. August 2025 Unit Economics Review & Strategic Sunset"
                  : "02. 2025 年 8 月单位经济复核与战略归档"}
              </div>
              <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Why We Voluntarily Archived the Standalone Mini-Program"
                  : "为什么团队决定主动归档独立小程序"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "By mid-2025, top-line metrics appeared sound: 15,000+ verified student accounts and low customer acquisition cost. A unit-economics review conducted in August 2025, however, showed that moderating hundreds of course-level WeChat groups per campus, building bespoke student-union features, and sustaining multi-city offline merchant partnerships in Boston and London depended on heavy bilateral human operations."
                  : "至 2025 年年中，项目在注册规模与自然获取指标上保持稳定（15,000+ 实名用户、零付费买量成本）。但在 2025 年 8 月进行单位经济（Unit Economics）核算时，结果显示单校上百个课友群的日常维护、面向不同学联的定制开发以及波士顿、伦敦多城市线下商户对接，均需要持续投入高强度双边人力运营。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "That operational overhead did not scale cleanly against low-ticket £3/year membership pricing and seasonal merchant cycles. Rather than subsidizing unscalable manual workflows, the team proactively archived the standalone Mini-Program in August 2025 while retaining its standardized private-traffic SOPs and ongoing shareholder advisory structure."
                  : "在 £3/年低客单价会员卡及强季节性商户投放约束下，重人力双边运营难以随校数增加摊薄成本。团队于 2025 年 8 月主动归档了独立小程序，保留标准化私域与内容运营 SOP，本人继续以股东及顾问身份参与战略评估。"}
              </p>
            </section>
          </div>

          {/* Section 3: Evidence Gallery */}
          <CaseGallery images={UCIRCLE_GALLERY_IMAGES} />
        </div>

        {/* Right Sticky Margin Notes */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-5">
          <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Margin Notes" : "页边注记"}
          </div>
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {marginNotes.map((note, idx) => (
              <div key={idx} className="py-4 space-y-1">
                <div className="text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                  {note.label[lang]}
                </div>
                <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                  {note.text[lang]}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </PageFade>
  );
}
