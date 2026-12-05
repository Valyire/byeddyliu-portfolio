"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { UCIRCLE_GALLERY_IMAGES } from "@/config/site";
import { useLanguage } from "./LanguageProvider";
import { PageFade, ParallaxPhotoBand } from "./EditorialMotion";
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
        "零投放自然搜索增长",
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
      label: { en: "Traffic Audit", zh: "自然流量结构" },
      text: {
        en: "97.41% organic discovery across WeChat Official Account (73.58%), Search (23.83%), and Video Channels (2.59%), timed to Pass Time and July housing waves.",
        zh: "97.41% 流量源于微信自然发现：公众号 73.58% + 搜一搜 23.83% + 视频号 2.59%，集中卡位选课季与 7 月租房波峰。",
      },
    },
    {
      label: { en: "Outcome (Aug 2025)", zh: "结局与当前状态" },
      text: {
        en: "Proactively sunset the standalone Mini-Program in August 2025 after a unit-economics audit; preserved standardized SOPs and continuing shareholder advisory.",
        zh: "2025 年 8 月完成单位经济复核后主动归档独立小程序，保留模块化获客与社群 SOP 并延续股东顾问身份。",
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
            : "杭州全岸科技（Ucircle）· 联合创始人复盘实录"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Ucircle Cross-Border Campus Network: 0-to-1 Architecture & Strategic Sunset"
            : "Ucircle 跨境高校社区：从零搭建、自然增长引擎与 2025 战略归档复盘"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "How we grew a verified student ecosystem to 15,000+ users across seven US campuses and UCL on zero paid ad spend—and why we proactively wound down the standalone Mini-Program in August 2025."
            : "在零付费广告投入下将实名校园网络拓展至美英八校 15,000+ 学生，并在 2025 年 8 月因双边人效与单位经济制约选择体面归档的一手复盘。"}
        </p>
      </header>

      <CaseMetadataBar
        role={meta.role}
        period={meta.period}
        location={meta.location}
        methods={meta.methods}
      />

      <ParallaxPhotoBand
        src="/images/editorial/research-brown-campus.jpg"
        alt="Ucircle university campus network"
        caption={
          lang === "en"
            ? "Operating across seven US university towns and University College London (UCL)."
            : "服务横跨七所美国大学城与英国伦敦大学学院（UCL）的新生实名社群。"
        }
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
              : "微信端纯自然流量占比（零付费买量）"}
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
                : "01. 碎片化微信群痛点与学联数字化缺口"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Before leaving for college in California, Boston, or London, overseas Chinese students routinely stitched together student life out of dozens of ad-hoc WeChat groups—trying to catch Pass Time course-registration windows, ask seniors about landlords, sell second-hand furniture, share parcel forwarding, or find travel companions. Yet nearly every open chat group collapsed into commercial broker spam within months."
                : "过去多年里，即将赴美或赴英读书的中国学生几乎只能靠散落的二维码爬群解决所有落地难题：抢课选课（Pass Time）、租房转租、二手家具闲置、海外转运拼邮与校园求助。但公开微信群往往撑不过一个学期，就会被假冒学生的商号与灰产中介刷屏彻底摧毁信任。"}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Local student unions (CSSAs) wanted cleaner infrastructure just as badly, but lacked lightweight engineering to verify student email domains automatically, index more than 100 course-specific chat rooms per university, or digitize neighborhood restaurant discounts beyond plastic membership cards."
                : "另一侧，各地中国学联（CSSA）长期苦于没有轻量化数字工具：人工核对在校身份耗时巨大、上百个分课码群（Course Groups）极难索引维护，周边餐厅的学联卡优惠也停留在发实体卡、微信群接龙的原始形态。2023 年我们决定将学术邮箱鉴权与模块化校园广场做成一套轻量产品。"}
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
                  : "为什么我们选择主动停更独立小程序"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "By mid-2025, our user graph and organic discovery numbers looked healthy on paper—15,000+ verified accounts and near-zero paid acquisition cost. Yet an honest unit-economics review in August 2025 forced a blunt realization: keeping hundreds of course-level WeChat groups orderly per campus, building custom administrative toggles requested by individual student unions, and running multi-city offline merchant BD across Boston and London required heavy, recurring bilateral human labor."
                  : "到 2025 年年中，Ucircle 在用户与流量账面上都算亮眼——15,000+ 实名注册、超过九成七的自然流量占比。但在 2025 年 8 月做完一轮诚实的单位经济（Unit Economics）盘点后，我们看清了一道硬约束：每个校区同时维持上百个具体课程互助群、响应不同学联的定制需求、并在波士顿与伦敦两座高人工城市持续维护线下商户关系，背后绑定了过重的双边人力运营成本。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Against £3/year student-card ticket sizes and seasonal merchant budgets, that bilateral operations load did not compound cleanly into venture-scale software margins. Rather than burning shareholder capital chasing hollow GMV metrics, we proactively archived the standalone Mini-Program in August 2025—keeping our modular private-traffic SOPs intact while I transitioned to ongoing equity partner advisory."
                  : "对比 £3/年级别的校园卡低客单价与季节性波动的商户预算，重度双边人工投入并不能在扩校时自然摊薄成高毛利 SaaS 规模。与其耗费资本去维持表面热闹的低效扩张，团队在 2025 年 8 月主动归档了独立小程序，完整沉淀下可复用的零投放内容与私域 SOP，我也继续以股东与权益合伙人身份参与后续战略评估。"}
              </p>
            </section>
          </div>

          {/* Section 3: Configurable Evidence Gallery */}
          <CaseGallery images={UCIRCLE_GALLERY_IMAGES} />
        </div>

        {/* Right Sticky Margin Notes */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-6 lg:pt-0 lg:pl-8 space-y-5">
          <div className="text-xs font-medium text-[#161615] dark:text-[#EFECE6]">
            {lang === "en" ? "Founder Margin Notes" : "创始人页边注记"}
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
