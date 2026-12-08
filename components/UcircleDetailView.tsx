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
                ? "01. The Fragmented Student Ecosystem"
                : "01. 碎片化的海外学生生态与工具缺口"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Before arriving in California, Boston, or London, incoming international students depended on sprawling WeChat chat threads for course registration (Pass Time), apartment subleases, second-hand furniture turnover, cross-border parcel forwarding, and roommate matching. With zero identity screening at entry, public group chats were routinely saturated by commercial spam and unverified brokers within weeks of orientation."
                : "赴加州、波士顿或伦敦就读之前，留学生长期依靠分散的微信群处理选课（Pass Time）、租房转租、二手家具流通与跨境转运。由于缺少入口核验，公开群聊往往在迎新几周内便被商业广告账号与灰产中介淹没。"}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Student unions (CSSAs) faced a parallel administrative bottleneck: volunteers possessed strong event-organizing credibility on campus, yet lacked lightweight software tooling to authenticate active university emails, index more than 100 course-specific study chats, or digitize neighborhood business discounts beyond short-lived plastic cards."
                : "各校中国学联（CSSA）也面临对称的结构短板：学生组织具备校内公信力与迎新动员能力，却缺少轻量级数字系统来自动化核验校内邮箱、管理每校上百个按课程划分的学业群组，或把零散商户折扣纳入可持续核销的数字账簿。"}
            </p>
          </div>

          {/* Bespoke Visual Component 1: 3-Layer System Diagram */}
          <UcircleSystemDiagram />

          {/* Sections 2–4: Zero-CAC, Identity Gate & B2B2C, August 2025 Sunset */}
          <div className="max-w-[68ch] space-y-10 mt-10">
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "02. Zero-CAC Architecture & Modular Replication"
                  : "02. 零买量增长架构与跨校模块化复制"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Rather than purchasing transient ad bursts during fall orientation, we engineered a repeatable acquisition SOP anchored around three annual academic peaks: Pass Time course registration, the July housing migration window, and fall arrival. Each campus received Swiss-grid modular visual posters and partner announcements for UC/Boston chapters alongside UCL CSSA, deployed under a standardized \"4+2\" publishing cadence coordinating eight or more structured community hubs per campus."
                  : "团队没有把有限资金消耗在开学季一次性竞价广告上，而是围绕选课窗口（Pass Time）、七月租房高峰与九月入学季三大年度周期搭建可复用内容体系：面向美国七校及伦敦大学学院（UCL）学联统一输出瑞士网格（Swiss-grid）模块化视觉海报，按标准化“4+2”运营 SOP 协同推进单校 8+ 核心场景社群运转。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Verified WeChat Index attribution confirmed the resulting compounding loop: 97.41% of discovery arrived organically—split across Official Account long-form guides (73.58%), WeChat Search intent (23.83%), and Video Channels (2.59%)—with 0% paid ad dependency across multi-campus expansion."
                  : "微信指数后台归因核验证实了复利效应：全站 97.41% 流量来自微信自然触达（公众号沉淀图文占 73.58%，搜一搜精准检索占 23.83%，视频号占 2.59%），在保持 0% 付费广告投放的前提下跑通跨校规模化冷启动。"}
              </p>
            </section>

            <section className="space-y-4 pt-6 border-t border-[var(--hairline)]">
              <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "03. Identity Gate & B2B2C Commercialization"
                  : "03. 学术邮箱准入闸口与 B2B2C 本地商业化"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Every account inside the Mini-Program passed a mandatory .edu or .ac.uk email verification check before unlocking campus housing threads or the A–Z faculty and 100+ course-code directory (such as UCL's AMER0010–0039 sequences). By suppressing broker noise early, ordinary student listings stayed credible—for instance, a single student second-hand post on the UCL plaza accumulated 517 organic views within five days—scaling the platform to 15,000+ verified students across eight campuses."
                  : "小程序从产品底层强制要求所有用户完成 .edu 或 .ac.uk 学术邮箱验证码核验，方可解锁本校租房贴与按 A–Z 院系及 100+ 课程编号索引的“课友群”矩阵（如 UCL 的 AMER0010–0039 序列）。门槛清晰降低了广场噪音量级，单条 UCL 学生二手帖在 5 天内即可获得 517 次自然浏览，平台累计沉淀美英 8 校 15,000+ 实名认证在校生。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "That verified zip-code density powered local B2B2C onboarding: more than 100 neighborhood merchants across Boston and London Bloomsbury (mapped by walking distance from <300m to 561m from UCL along Gower St, Ridgmount St, and Goodge St) integrated directly with the £3/year digital CSSA membership card inside the Mini-Program."
                  : "实名且精确到校区邮编的流量池，使本地 B2B2C 合作拥有明确转化依据：团队陆续接入波士顿及伦敦 Bloomsbury（按距 UCL 步行距离由不足 300 米至 561 米排列，覆盖 Gower St、Ridgmount St 与 Goodge St）逾 100 家生活及餐饮商户，并与 £3/年的数字学联会员卡打通线上核销。"}
              </p>
            </section>

            <section className="my-10 border-l-2 border-[#7C2D36] dark:border-[#C05A66] pl-6 py-1 space-y-4">
              <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
                {lang === "en"
                  ? "04. August 2025 Unit Economics Retrospective & Strategic Sunset"
                  : "04. 2025 年 8 月单位经济复盘与主动战略归档"}
              </div>
              <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Why We Voluntarily Archived the Standalone Mini-Program"
                  : "为什么团队选择在规模平稳时主动归档独立小程序"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "By mid-2025, top-line vanity numbers looked healthy: 15,000+ verified accounts and near-zero paid acquisition cost. Yet a rigorous unit-economics review conducted in August 2025 laid bare the underlying operational ceiling. Moderating more than 100 course-level groups per university, maintaining bespoke student-union integrations, and servicing fragmented local merchant campaigns in Boston and London demanded heavy bilateral manual operations."
                  : "至 2025 年年中，前端规模与流量指标依然平稳（15,000+ 实名账户、零付费买量）。但在 2025 年 8 月进行的单位经济（Unit Economics）复核中，业务天花板清晰显现：单校上百个课友群的内容风控、响应不同学联定制需求以及波士顿、伦敦多城线下商户的反复排期对账，高度依赖重人力双边统筹。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Low-ticket £3/year digital membership fees and seasonal merchant windows could not absorb that recurring labor load across additional campuses without eroding quality. Rather than prolonging unscalable bilateral overhead, we proactively archived the standalone Mini-Program in August 2025—preserving our standardized acquisition SOPs and continuing my role in an ongoing shareholder and strategic advisory capacity."
                  : "低客单价的 £3/年数字会员费与高度集中在学期初的商户预算，不足以在继续拓校的同时摊薄持续增长的人力运维成本。与其依靠低效人工继续补贴平台，团队于 2025 年 8 月决定主动战略归档独立小程序，将可复用的私域内容 SOP 资产封存留档，本人亦持续作为股东及顾问参与杭州全岸科技的后续战略评估。"}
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
