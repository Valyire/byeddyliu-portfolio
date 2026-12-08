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
      en: "US Campuses (UCI, UCSB, UCD, UMN, SUNY Buffalo…) & UK G5 (UCL)",
      zh: "美国多所高校（UCI、UCSB、UCD、UMN、SUNY Buffalo 等）与英国 UCL",
    },
    methods: {
      en: [
        "WeChat Mini-Program",
        ".edu/.ac.uk Auth Gate",
        "3-Mode Campus Expansion",
        '"4+2" Group SOP',
        "WeChat + Xiaohongshu Mix",
      ],
      zh: [
        "微信小程序产品",
        "学术邮箱实名鉴权",
        "三模式跨校拓展",
        "“4+2”社群 SOP",
        "微信与小红书双轨获客",
      ],
    },
  };

  const expansionModes = [
    {
      index: "Mode A",
      label: {
        en: "Student Union (CSSA) Partnerships",
        zh: "学生会（CSSA）深度共建",
      },
      campuses: "UCL · UC Irvine (UCI)",
      detail: {
        en: "Embedding verified digital membership cards, course-group navigation, and orientation handbooks inside official student-union channels.",
        zh: "将实名数字学联卡、课友群索引与迎新指南直接接入合作学联（CSSA）官方分发链路。",
      },
    },
    {
      index: "Mode B",
      label: {
        en: "Campus Ambassador Networks",
        zh: "校园大使节点孵化",
      },
      campuses: "SUNY Buffalo · UC Santa Barbara (UCSB)",
      detail: {
        en: "Recruiting student ambassadors per campus to localize Swiss-grid promotional assets and coordinate seasonal Pass Time and housing cohorts.",
        zh: "按校招募本地学生大使，快速本地化瑞士网格视觉海报并承担选课季与租房季社群引流。",
      },
    },
    {
      index: "Mode C",
      label: {
        en: "Hybrid Model (CSSA + Ambassadors)",
        zh: "混合协同模式（学联 + 校园大使）",
      },
      campuses: "UC Davis (UCD) · University of Minnesota (UMN)",
      detail: {
        en: "Pairing official student-union co-branding with dedicated ground ambassadors for high-density group launches and local business onboarding.",
        zh: "联合官方学联背书与地面学生大使团队，支撑单校高密度社群激活与周边商户同步上线。",
      },
    },
  ];

  const marginNotes = [
    {
      label: { en: "Corporate Entity", zh: "运营主体" },
      text: {
        en: "Hangzhou Quan'an Technology Ltd. (Ucircle Cross-Border Campus Platform).",
        zh: "杭州全岸科技有限公司（Ucircle 跨境校园平台）。",
      },
    },
    {
      label: { en: "Channel Math", zh: "渠道归因口径" },
      text: {
        en: "WeChat Index traffic share (2023–2024): 97.41% text/search (73.58% Official Accounts + 23.83% Search) + 2.59% Video Channels = 100% non-paid WeChat traffic. Xiaohongshu combined owned accounts with paid traffic promotion.",
        zh: "微信指数流量构成（2023–2024）：97.41% 图文与搜索（公众号 73.58% + 搜一搜 23.83%）+ 2.59% 视频号 = 100% 非付费微信自然流量；小红书则采用账号运营结合付费投流。",
      },
    },
    {
      label: { en: "Status (Aug 2025)", zh: "归档时间线" },
      text: {
        en: "Proactively archived the standalone Mini-Program in August 2025 following a unit-economics audit; preserved modular SOPs and continuing shareholder advisory.",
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
            ? "Hangzhou Quan'an Technology Ltd. (Ucircle) · 5-Chapter Founder Retrospective"
            : "杭州全岸科技（Ucircle）· 五章联合创始人深度复盘"}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] text-[#161615] dark:text-[#EFECE6] leading-[1.12] mb-4">
          {lang === "en"
            ? "Ucircle: Multi-Campus Expansion, Channel Mix & Strategic Sunset"
            : "Ucircle 跨境高校社区：三模式拓校、渠道账本与 2025 年归档复盘"}
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[#6B6862] dark:text-[#9B968E]">
          {lang === "en"
            ? "Scaling a verified .edu and .ac.uk campus network to 15,000+ students across US universities and UCL using a hybrid acquisition mix (100% non-paid WeChat traffic + owned/paid Xiaohongshu campaigns)—and why our August 2025 unit-economics review prompted a proactive shutdown."
            : "通过 .edu 与 .ac.uk 学术邮箱鉴权沉淀美英高校 15,000+ 实名学生用户，结合微信生态（100% 非付费自然流量）与小红书（账号运营 + 付费投流）双轨增长，并在 2025 年 8 月完成单位经济审视后主动归档的真实复盘。"}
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
              ? "Verified .edu / .ac.uk campus users across US & UK campuses"
              : "美英高校累计学术邮箱实名认证学生"}
          </div>
        </div>
        <div className="py-5 sm:px-6">
          <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
            97.41% + 2.59%
          </div>
          <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "WeChat Index discovery mix (100% non-paid WeChat traffic)"
              : "微信生态自然流量构成（73.58% 公众号 + 23.83% 搜一搜 + 2.59% 视频号）"}
          </div>
        </div>
        <div className="py-5 sm:pl-6">
          <div className="font-editorial text-3xl sm:text-4xl text-[#161615] dark:text-[#EFECE6] mb-1">
            100+
          </div>
          <div className="text-xs text-[#6B6862] dark:text-[#9B968E]">
            {lang === "en"
              ? "Boston & London LBS merchants + £3/yr digital CSSA cards"
              : "波士顿与伦敦合作商户及 £3/年数字学联卡"}
          </div>
        </div>
      </div>

      {/* Main Long-Form Founder Retrospective + Right Margin Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8 min-w-0">
          {/* Chapter 01: Overseas Student Pain Points & CSSA Gap */}
          <div className="max-w-[68ch] space-y-5">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "01. Overseas Student Pain Points & The CSSA Gap"
                : "01. 碎片化海外学生痛点与学联数字化缺口"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Before arriving in California, Boston, or London, incoming international students depended on sprawling WeChat chat threads for Pass Time course registration, apartment subleases, second-hand furniture turnover, parcel forwarding, and peer Q&A. Without authentication at entry, open group chats were routinely saturated by commercial spam and unverified brokers within weeks of orientation."
                : "赴加州、波士顿、明尼苏达或伦敦就读之前，中国留学生长期依靠分散的微信群处理选课（Pass Time）、租房转租、二手闲置流通与跨境转运。由于缺少入口核验，公开群聊往往在迎新几周内便被商业广告账号与灰产中介淹没。"}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Student unions (CSSAs) faced a parallel operational bottleneck: volunteers carried campus trust and orientation organizing authority, yet lacked lightweight tooling to authenticate active .edu or .ac.uk emails, index over 100 course-specific groups per school, or digitize neighborhood discounts into verifiable local merchant portals."
                : "各校中国学联（CSSA）也面临对称的运维缺口：学生会具备校内信任背书，却缺少轻量级系统自动核验学生邮箱、管理单校上百个按课程划分的学业群组，或将周边商户权益沉淀为可核销的线上目录。"}
            </p>
          </div>

          {/* Chapter 02: 3-Mode Multi-Campus Expansion Matrix */}
          <div className="max-w-[68ch] mt-12 pt-10 border-t border-[var(--hairline)] space-y-6">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? "02. Differentiated 3-Mode Multi-Campus Expansion"
                : "02. 因校制宜的跨校三模式拓展矩阵"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Campus governance varies widely by university size, student-union independence, and existing social-media penetration. Rather than enforcing a uniform playbook, we structured multi-campus expansion across three distinct operating partnerships:"
                : "不同海外高校在学联资源统筹能力、新生社群分布与本土商业半径上差异显著。团队未强求单一落地模版，而是将跨校拓展拆解为三种合作结构："}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
              {expansionModes.map((mode) => (
                <div key={mode.index} className="py-5 md:px-5 first:md:pl-0 last:md:pr-0 space-y-2">
                  <div className="font-mono text-[11px] text-[#7C2D36] dark:text-[#C05A66]">
                    {mode.index}
                  </div>
                  <h3 className="font-editorial text-lg text-[#161615] dark:text-[#EFECE6] leading-snug">
                    {mode.label[lang]}
                  </h3>
                  <div className="text-[11px] font-mono text-[#161615] dark:text-[#EFECE6]">
                    {mode.campuses}
                  </div>
                  <p className="text-xs leading-relaxed text-[#6B6862] dark:text-[#9B968E]">
                    {mode.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter 03: Platform Acquisition Mix & Modular "4+2" SOP */}
          <div className="max-w-[68ch] mt-12 pt-10 border-t border-[var(--hairline)] space-y-5">
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
              {lang === "en"
                ? '03. Channel Acquisition Mix, Swiss-Grid Posters & "4+2" SOP'
                : "03. 双轨平台获客账本、模块化视觉与“4+2”社群 SOP"}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? "Acquisition operated distinctly across WeChat and external social platforms. Within the WeChat ecosystem (zero paid-ad spend), 2023–2024 WeChat Index discovery data recorded 97.41% text and search discovery—comprising 73.58% Official Account content and 23.83% WeChat Search (搜一搜)—plus 2.59% from Video Channels (视频号), summing to 100% non-paid WeChat traffic timed around three annual academic peaks (Pass Time, spring/summer transition, and July housing). Outside WeChat, Xiaohongshu (RED Note) growth combined owned-account content operation with targeted paid traffic promotion (账号运营 + 付费投流) to capture early incoming cohorts."
                : "不同内容生态的获客结构存在本质差异。在微信生态内部（零付费广告投放），2023–2024 年微信指数后台显示 97.41% 发现流量来自图文与检索（公众号内容占 73.58%，微信搜一搜占 23.83%），叠加视频号 2.59%，共同构成 100% 非付费微信生态自然流量，并精准匹配 Pass Time 选课、春季过渡与七月租房三大波峰；而在微信之外的小红书端，团队则并行采用「自有账号内容运营 + 定向付费投流」双轨模式触达早期新生人群。"}
            </p>
            <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
              {lang === "en"
                ? 'On the execution floor, modular Swiss-grid posters allowed one-minute localization across campuses, while a standardized "4+2" operations SOP (4 core student ops leads paired with 2 automated management accounts) maintained 8+ active scene groups per campus across academic advising, housing, and second-hand exchange.'
                : "在一线执行端，内部构建的瑞士网格（Swiss-grid）模块化海报可在一分钟内切换校名与二维码完成跨校分发；社群维护则依托「4+2」标准流程（4 名核心运营配合 2 个自动化管理号）在单校同步运转 8+ 高频互助群，覆盖选课、转租与二手闲置交换。"}
            </p>
          </div>

          {/* Bespoke Visual Component 1: 3-Layer System Diagram */}
          <UcircleSystemDiagram />

          {/* Chapters 04 & 05 */}
          <div className="max-w-[68ch] space-y-10 mt-10">
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "04. Identity Gate, Course Directory & B2B2C Commercialization"
                  : "04. 学术邮箱准入闸口、百门课号索引与本地 B2B2C 商业化"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Every account inside the Mini-Program passed a mandatory .edu or .ac.uk email verification gate before posting housing threads or joining the A–Z faculty and 100+ course-code directory (such as UCL's AMER0010–0039 courses). Stripping unverified brokers lifted peer-thread credibility—for instance, a single student second-hand listing reached 517 organic views within five days—scaling to 15,000+ verified students overall."
                  : "小程序底层强制所有账户完成 .edu 或 .ac.uk 学术邮箱验证码核验，方可解锁同校租房转租贴与按 A–Z 院系及 100+ 课程编号检索的“课友群”体系（例如 UCL 的 AMER0010–0039 课号序列）。屏蔽外部营销号显著提高了信息可信度：单条校园广场二手闲置帖在 5 天内达成 517 次自然浏览，平台累计沉淀 15,000+ 实名认证在校生。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "That verified zip-code density enabled local B2B2C merchant partnerships: 100+ merchants across Boston and London Bloomsbury—indexed by walking distance from <300m to 561m from UCL—connected directly to the £3/year digital CSSA membership card inside the Mini-Program."
                  : "经过认证的校区邮编与真实在读学生密度为本地商户合作提供了扎实转化依据：团队陆续签约波士顿与伦敦 Bloomsbury（按距 UCL 步行距离从 <300m 至 561m 排序）逾 100 家生活及餐饮商户，并打通小程序端内 £3/年数字学联会员卡即时核销。"}
              </p>
            </section>

            <section className="my-10 border-l-2 border-[#7C2D36] dark:border-[#C05A66] pl-6 py-1 space-y-4">
              <div className="text-xs font-medium text-[#7C2D36] dark:text-[#C05A66]">
                {lang === "en"
                  ? "05. August 2025 Unit-Economics Post-Mortem & Strategic Sunset"
                  : "05. 2025 年 8 月单位经济复盘与主动战略归档"}
              </div>
              <h2 className="font-editorial text-2xl sm:text-[1.75rem] text-[#161615] dark:text-[#EFECE6]">
                {lang === "en"
                  ? "Why We Voluntarily Archived the Standalone Mini-Program"
                  : "当双边人力成本碰上低客单会员费：主动归档的财务判断"}
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "By mid-2025, top-line metrics appeared sound: 15,000+ verified student accounts and a 100% non-paid WeChat discovery split. An August 2025 unit-economics audit, however, exposed the structural mismatch underneath. Coordinating paid Xiaohongshu promotional spend, recruiting campus ambassadors, accommodating bespoke student-union engineering requests, moderating over 100 course-level WeChat groups per school, and servicing seasonal Boston/London merchant onboarding imposed heavy bilateral manual labor."
                  : "至 2025 年年中，前端用户规模与微信自然发现指标依然稳健（15,000+ 实名认证用户）。但在 2025 年 8 月开展全盘单位经济（Unit Economics）复核时，业务模型中的刚性约束完全显性化：一方面小红书端仍需维持一定规模的付费投流预算与内容排期，另一方面校园大使管理、学联定制功能开发、单校上百个课友群的日常人工风控以及波士顿、伦敦多城线下商户对接，共同叠加出沉重的双边人力运营成本。"}
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#161615]/85 dark:text-[#EFECE6]/85">
                {lang === "en"
                  ? "Low-ticket £3/year digital membership fees and concentrated August–September merchant budgets could not amortize that recurring bilateral overhead across additional schools. Rather than subsidizing unscalable manual workflows, we proactively archived the standalone Mini-Program in August 2025—preserving standardized community SOPs while continuing in a shareholder and strategic advisory role."
                  : "£3/年的低客单数字会员费及高度集中于八九月份的本地商户投放窗口，无法随校区数量增加自然摊薄上述人力运维成本。与其持续补贴无法形成规模杠杆的重人工流程，团队于 2025 年 8 月果断选择主动战略归档独立小程序，将可复用的社群 SOP 与运营文档资产封存留档，本人亦继续作为杭州全岸科技股东及顾问参与方向评估。"}
              </p>
            </section>
          </div>

          {/* Evidence Gallery */}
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
