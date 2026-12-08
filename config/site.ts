export type BilingualText = {
  en: string;
  zh: string;
};

export interface NavChildItem {
  id: string;
  href: string;
  label: BilingualText;
  caption?: BilingualText;
}

export interface NavItem {
  id: string;
  href: string;
  label: BilingualText;
  children?: NavChildItem[];
}

export interface GalleryImageItem {
  src: string;
  caption_en: string;
  caption_zh: string;
}

export interface FeaturedWorkItem {
  slug: string;
  href: string;
  title: BilingualText;
  domain: BilingualText;
  year: string;
  summary: BilingualText;
  imageUrl: string;
  caption: BilingualText;
}

export interface NowEntry {
  label: BilingualText;
  value: BilingualText;
}

export interface SiteConfig {
  siteUrl: string;
  domain: string;
  heroImageUrl: string;
  heroBackdrop: string;
  heroBackdropAlt: BilingualText;
  heroDiptych: {
    primary: string;
    primaryAlt: BilingualText;
    secondary: string;
    secondaryAlt: BilingualText;
  };
  person: {
    name: BilingualText;
    shortBrand: string;
    heroTitle: string;
    brandDisplay: string;
    baseLocation: BilingualText;
    positioning: BilingualText;
    heroIntro: BilingualText;
  };
  now: {
    updated: string;
    items: NowEntry[];
  };
  featuredWorks: FeaturedWorkItem[];
  contacts: {
    email: string;
    linkedin: string;
    linkedinLabel: string;
  };
  downloads: {
    cvEnUrl: string;
    cvZhUrl: string;
  };
  /**
   * Paste your live Esri ArcGIS StoryMaps embed URL here (e.g. "https://storymaps.arcgis.com/stories/...")
   * Leave empty "" to render the interactive 3-Part spatial chapter preview.
   */
  arcgisEmbedUrl: string;
  /**
   * Web3Forms free client-side submission endpoint & placeholder access key.
   * Get your free key at https://web3forms.com/ and replace WEB3FORMS_ACCESS_KEY below.
   */
  web3formsAccessKey: string;
  web3formsEndpoint: string;
  nav: NavItem[];
  seo: {
    title: string;
    ogTitle: string;
    description: string;
    keywords: string[];
  };
}

export const UCIRCLE_GALLERY_IMAGES: GalleryImageItem[] = [
  {
    src: "/images/ventures/ucircle-email-gate.jpg",
    caption_en:
      "Academic email verification gate (@ucl.ac.uk / .edu) restricting access to verified university cohorts.",
    caption_zh:
      "小程序学术邮箱（@ucl.ac.uk / .edu）验证码准入页面，用于核验在校学生身份。",
  },
  {
    src: "/images/ventures/ucircle-517-post.jpg",
    caption_en:
      "Campus plaza listing showing a single second-hand post reaching 517 organic views within 5 days.",
    caption_zh:
      "UCL 校区广场实景，单条二手闲置帖在 5 天内获得 517 次自然浏览。",
  },
  {
    src: "/images/ventures/ucircle-merchants-ucl.jpg",
    caption_en:
      "London Bloomsbury merchant directory sorted by walking distance (<300m to 561m from UCL) and paired with the £3/yr digital CSSA card.",
    caption_zh:
      "伦敦 Bloomsbury 周边合作商户目录，按距 UCL 步行距离排序并支持 £3/年数字会员卡核销。",
  },
  {
    src: "/images/ventures/ucircle-course-groups.jpg",
    caption_en:
      "Course-code and A–Z faculty group directory (AMER0010–0039) indexing cohorts prior to arrival.",
    caption_zh:
      "按具体课程代码（AMER0010–0039）组织的院系课友群索引界面。",
  },
  {
    src: "/images/ventures/ucircle-modular-poster.jpg",
    caption_en:
      "Modular campus poster template designed in-house to permit rapid inter-campus localization without external agencies.",
    caption_zh:
      "内部设计的模块化校园海报模板，用于零外包预算下的跨校快速复用。",
  },
  {
    src: "/images/ventures/ucircle-organic-index.jpg",
    caption_en:
      "Traffic attribution snapshot across peak enrollment periods: 73.58% Official Account, 23.83% Search, and 2.59% Video Channels (97.41% organic total).",
    caption_zh:
      "入学高峰期流量来源统计：公众号 73.58%、搜一搜 23.83%、视频号 2.59%（合计 97.41% 自然流量）。",
  },
];

export const HERO_IMAGE_URL = "/images/editorial/hk-street.jpg";
export const DOCS_BASE_URL = (
  process.env.NEXT_PUBLIC_DOCS_BASE_URL || "/docs"
).replace(/\/$/, "");
export const DOCS_ASSETS = {
  westernizationParadox: `${DOCS_BASE_URL}/westernization-paradox.pdf`,
  costsOfWarBrief: `${DOCS_BASE_URL}/costs-of-war-capitol-hill-brief.pdf`,
  cvPolicyResearch: `${DOCS_BASE_URL}/cv-policy-research.pdf`,
  cvStrategyComms: `${DOCS_BASE_URL}/cv-strategy-comms.pdf`,
  cvHigherEdOps: `${DOCS_BASE_URL}/cv-highered-ops.pdf`,
  phdResearchProposal: `${DOCS_BASE_URL}/phd-research-proposal.pdf`,
};
export const COW_ARCGIS_URL =
  "https://storymaps.arcgis.com/stories/56bdb2b46f6f4d4488da74331e7dd6a6";
export const ARCGIS_EMBED_URL = COW_ARCGIS_URL;
export const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export const siteConfig: SiteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://byeddyliu.com",
  domain: "byeddyliu.com",
  heroImageUrl: HERO_IMAGE_URL,
  heroBackdrop: "/images/editorial/hero-twilight-harbor.jpg",
  heroBackdropAlt: {
    en: "Victoria Harbour skyline in twilight mist across calm slate water",
    zh: "暮霭与静水映衬下的维多利亚港天际线",
  },
  heroDiptych: {
    primary: "/images/editorial/hk-street.jpg",
    primaryAlt: {
      en: "Pennington Street corridor in Hong Kong, photographed by Eddy Liu",
      zh: "香港边宁顿街街景，刘浩一摄",
    },
    secondary: "/images/editorial/providence-dusk.jpg",
    secondaryAlt: {
      en: "Providence skyline at dusk framed from a window, photographed by Eddy Liu",
      zh: "普罗维登斯暮色窗景，刘浩一摄",
    },
  },
  person: {
    name: {
      en: "Haoyi (Eddy) Liu",
      zh: "刘浩一",
    },
    shortBrand: "Eddy Liu",
    heroTitle: "Eddy Liu · 刘浩一",
    brandDisplay: "Haoyi (Eddy) Liu · 刘浩一",
    baseLocation: {
      en: "APAC & North America",
      zh: "亚太与北美",
    },
    positioning: {
      en: "Policy research, cross-border commercial fieldwork, and empirical research tools. Working across APAC and North America.",
      zh: "从事公共政策研究、跨境商业田野与实证工具构建。长期往返于亚太与北美。",
    },
    heroIntro: {
      en: "Policy research, cross-border commercial fieldwork, and empirical research tools. Working across APAC and North America.",
      zh: "从事公共政策研究、跨境商业田野与实证工具构建。长期往返于亚太与北美。",
    },
  },
  now: {
    updated: "Dec 2026",
    items: [
      {
        label: { en: "Carbon Lock-in & Urban Form", zh: "碳锁定与城市形态" },
        value: {
          en: "Andreas Malm's Fossil Capital (2016) vs. US inner-city freeways and Chinese perimeter expressways",
          zh: "结合 Andreas Malm《化石资本》比较中美高速路网对城市交通与步行密度的锁定差异",
        },
      },
      {
        label: { en: "LSE Review of Books", zh: "在读政治经济学书评" },
        value: {
          en: "Causal Processes and their Warrant · Analog Labor in a Digital World · Economy of Traces",
          zh: "Causal Processes and their Warrant · Analog Labor in a Digital World · Economy of Traces",
        },
      },
      {
        label: { en: "Museum & Urban Observation", zh: "美术馆与城市空间" },
        value: {
          en: "Boston (MFA, ICA, Gardner) · New York public reading rooms · Hong Kong civic transitions",
          zh: "波士顿美术馆集群（MFA/ICA/Gardner）· 纽约图书馆空间 · 香港公共街道尺度",
        },
      },
      {
        label: { en: "Constraint Strategy", zh: "约束博弈建模" },
        value: {
          en: "Nash equilibrium & tire-degradation trees in Formula 1 pit-wall decision modeling",
          zh: "纳什均衡、占优策略与轮胎衰减曲线下的 F1 进站实时博弈模型",
        },
      },
    ],
  },
  featuredWorks: [
    {
      slug: "costs-of-war",
      href: "/research/costs-of-war",
      title: {
        en: "Costs of War — Federal Spending & Employment Multipliers",
        zh: "战争代价项目 — 联邦军费支出与就业乘数",
      },
      domain: { en: "Policy Research & Spatial GIS", zh: "政策研究与空间制图" },
      year: "2025",
      summary: {
        en: "1,500+ empirical records processed in R and 500+ records verified in Excel against Watson Institute datasets to build a three-part Esri ArcGIS StoryMap, eight Capitol Hill toolkits, and a D.C. outreach CRM.",
        zh: "在 R 中处理 1,500+ 条数据记录，在 Excel 中核验 500+ 条数据记录，构建三部曲 Esri ArcGIS StoryMap、8 份国会山政策工具包及华盛顿智库外联数据库。",
      },
      imageUrl: "/images/editorial/library-hall.jpg",
      caption: {
        en: "Special collections archive photographed during graduate research.",
        zh: "研究生期间于历史文献馆拍摄。",
      },
    },
    {
      slug: "ucircle",
      href: "/ventures/ucircle",
      title: {
        en: "Ucircle — Multi-Campus Cross-Border Community & Unit Economics",
        zh: "Ucircle — 跨国多校园实名社区与单位经济复盘",
      },
      domain: { en: "Venture Retrospective", zh: "商业实践复盘" },
      year: "2023–2025",
      summary: {
        en: "Cross-border campus network behind mandatory .edu and .ac.uk email verification, scaling across US and UK universities before archiving standalone Mini-Program operations in August 2025.",
        zh: "基于 .edu 与 .ac.uk 学术邮箱认证机制搭建的跨国高校社群网络，覆盖美英多所高校，并于 2025 年 8 月完成单位经济复核后主动归档独立小程序。",
      },
      imageUrl: "",
      caption: {
        en: "Founder retrospective covering 3-mode campus expansion and strategic sunset.",
        zh: "包含三类跨校拓展模型、渠道拆分与 2025 年归档复盘。",
      },
    },
    {
      slug: "two-out-of-forty-one",
      href: "/notes/essays/two-out-of-forty-one",
      title: {
        en: "Two Out of Forty-One — Bay Area AI Startup Field Notes",
        zh: "41 家里的 2 家 — 旧金山湾区 AI 初创田野笔记",
      },
      domain: { en: "Commercial Fieldwork", zh: "商业田野调研" },
      year: "2026",
      summary: {
        en: "Eight months interviewing 41 AI startups across nine Bay Area industries (5 reviewed via VC financial reports, 36 via primary interviews): only 2 sustained positive operating cash flow at observation.",
        zh: "历时八个月追踪旧金山湾区九个行业 41 家 AI 初创公司（含 5 份 VC 财务报告核验及 36 家一线访谈）：仅 2 家在观察期具备正向经营现金流。",
      },
      imageUrl: "/images/editorial/pacific-coast.jpg",
      caption: {
        en: "Northern California Pacific corridor, photographed during Bay Area fieldwork.",
        zh: "北加州太平洋沿岸，湾区田野调研期间拍摄。",
      },
    },
    {
      slug: "research-papers",
      href: "/research/papers",
      title: {
        en: "Empirical Papers & Policy Exercises — Middle Class, Fast-Fashion ESG & Bay-Delta",
        zh: "实证专论与政策档案 — 中国中产、快时尚 ESG 与加州 Bay-Delta",
      },
      domain: { en: "Academic Archive", zh: "实证研究档案" },
      year: "2023–2026",
      summary: {
        en: "Five structured works spanning China's compressed middle-class values (SOC 195), global fast-fashion news framing (CSA 2023), California Bay-Delta habitat briefs, a Brown MPA South China Sea exercise, and maritime industrial capacity.",
        zh: "收录中国中产阶层“西方化悖论”（SOC 195）、快时尚供应链 ESG 框架（CSA 2023）、加州 Bay-Delta 栖息地治理、南海 48 小时政策推演与海军工业产能研究。",
      },
      imageUrl: "",
      caption: {
        en: "Five empirical papers and policy exercises with reproducible evidence digests.",
        zh: "五项实证专题与政策分析档案。",
      },
    },
    {
      slug: "osint-nexus",
      href: "/lab/osint-nexus",
      title: {
        en: "OSINT Nexus — Open-Corpus Intelligence & Human Judgment",
        zh: "OSINT Nexus — 开放语料情报协同与人工研判边界",
      },
      domain: { en: "Research Tooling", zh: "研究工具原型" },
      year: "2025–2026",
      summary: {
        en: "Fusing past empirical papers with official portals, scholarly feeds, Telegram, and X inside a structured repository paired with Maltego entity graphs, ArcGIS spatial mapping, and human analytical judgment.",
        zh: "将过往研究积累与官方门户、新刊文献、Telegram 与 X 动态沉淀为个人语料库，结合 Maltego 实体网络、ArcGIS 空间映射与严格的人机研判分工。",
      },
      imageUrl: "",
      caption: {
        en: "Open-corpus ingestion paired with Maltego, ArcGIS, and human judgment gates.",
        zh: "开放语料汇入与实体空间映射工作流。",
      },
    },
    {
      slug: "dheafrica",
      href: "/ventures/dheafrica",
      title: {
        en: "DHEAfrica — Community Mobilization & Medical Supply Chain",
        zh: "DHEAfrica — 社区动员与跨境医疗物资供应链交付",
      },
      domain: { en: "Field Logistics", zh: "一线物流协调" },
      year: "2022–2023",
      summary: {
        en: "Connecting Dr. Adelard Lilimo with UC Davis Brick Seminar, four grassroots Davis channels, ASUCD, Student Health, and AggieSurplus to dispatch consolidated medical freight to Congolese clinics.",
        zh: "携手 Dr. Adelard Lilimo 与 UC Davis Brick Seminar，通过四大本地动员渠道及 ASUCD、校医院与 AggieSurplus 调拨机制完成发往刚果合作医疗机构的集拼交付。",
      },
      imageUrl: "",
      caption: {
        en: "Davis campus and community mobilization consolidated for Congolese medical institutions.",
        zh: "戴维斯校园及社区四渠道动员发往刚果医疗机构的集拼交付。",
      },
    },
  ],
  contacts: {
    email: "hello@byeddyliu.com",
    linkedin: "https://linkedin.com/in/Liuhy20",
    linkedinLabel: "linkedin.com/in/Liuhy20",
  },
  downloads: {
    cvEnUrl: DOCS_ASSETS.cvPolicyResearch,
    cvZhUrl: DOCS_ASSETS.cvPolicyResearch,
  },
  arcgisEmbedUrl: COW_ARCGIS_URL,
  web3formsAccessKey: WEB3FORMS_ACCESS_KEY,
  web3formsEndpoint: WEB3FORMS_ENDPOINT,
  nav: [
    {
      id: "research",
      href: "/research",
      label: { en: "Research", zh: "研究" },
      children: [
        {
          id: "costs-of-war",
          href: "/research/costs-of-war",
          label: {
            en: "Costs of War & Spatial GIS",
            zh: "战争代价项目与空间 GIS",
          },
          caption: {
            en: "Brown Watson Institute · ArcGIS StoryMap",
            zh: "布朗大学沃森研究所 · 空间故事地图",
          },
        },
        {
          id: "south-china-sea",
          href: "/research/south-china-sea",
          label: {
            en: "South China Sea Policy Exercise",
            zh: "南海局势政策推演备忘录",
          },
          caption: {
            en: "Brown MPA 48-Hour Exercise · UN DPPA Audience",
            zh: "布朗 MPA 48 小时推演 · 模拟受众 UN DPPA",
          },
        },
        {
          id: "papers",
          href: "/research/papers",
          label: {
            en: "Empirical Papers & Policy",
            zh: "实证论文与政策档案",
          },
          caption: {
            en: "Fast Fashion ESG, Middle Class & Bay-Delta",
            zh: "快时尚 ESG、中国中产研究与加州流域治理",
          },
        },
        {
          id: "agenda",
          href: "/research#agenda",
          label: { en: "Research Agenda", zh: "核心研究议程" },
          caption: {
            en: "Environmental governance & green infrastructure",
            zh: "环境治理、绿色基建与跨区域实证政策",
          },
        },
      ],
    },
    {
      id: "ventures",
      href: "/ventures",
      label: { en: "Ventures", zh: "实践" },
      children: [
        {
          id: "ucircle",
          href: "/ventures/ucircle",
          label: {
            en: "Ucircle Campus Platform",
            zh: "Ucircle 高校社区项目",
          },
          caption: {
            en: "Hangzhou Quan'an Technology Ltd. (2023–2025)",
            zh: "杭州全岸科技 · 2023–2025",
          },
        },
        {
          id: "fieldwork",
          href: "/ventures/fieldwork",
          label: {
            en: "NA & Bay Area Fieldwork",
            zh: "北美消费与湾区 AI 田野",
          },
          caption: {
            en: "41 AI startups & 4 NA prepared-meal brands",
            zh: "41 家 AI 初创访谈与 4 家北美预制餐实测",
          },
        },
        {
          id: "dheafrica",
          href: "/ventures/dheafrica",
          label: {
            en: "DHEAfrica Supply Chain",
            zh: "DHEAfrica 跨国医疗供应链",
          },
          caption: {
            en: "UC Davis & Congolese clinic freight coordination",
            zh: "戴维斯多机构协同与刚果医疗物资交付",
          },
        },
      ],
    },
    {
      id: "lab",
      href: "/lab",
      label: { en: "Lab", zh: "实验室" },
      children: [
        {
          id: "diplosync",
          href: "/lab/diplosync",
          label: {
            en: "Diplosync (IR Research Prototype)",
            zh: "Diplosync 国际关系研究原型",
          },
          caption: {
            en: "Search-grounded IR reasoning & drafting",
            zh: "检索锚定地缘推理与写作组织",
          },
        },
        {
          id: "osint-nexus",
          href: "/lab/osint-nexus",
          label: { en: "OSINT Nexus", zh: "OSINT Nexus 开源情报" },
          caption: {
            en: "Open-source signal triage & spatial mapping",
            zh: "公开信号汇集与空间实体映射",
          },
        },
        {
          id: "artifacts",
          href: "/lab/artifacts",
          label: {
            en: "Spatial & Editorial Craft",
            zh: "空间叙事与学术编辑工作",
          },
          caption: {
            en: "Esri ArcGIS & peer-reviewed editorial work",
            zh: "Esri ArcGIS 制图与同行评审期刊编务",
          },
        },
      ],
    },
    {
      id: "notes",
      href: "/notes",
      label: { en: "Notes", zh: "随笔" },
      children: [
        {
          id: "essays",
          href: "/notes/essays",
          label: { en: "Essays & Field Notes", zh: "田野笔记与随笔" },
          caption: {
            en: "Bilingual MDX dispatches",
            zh: "中英双语长文随笔",
          },
        },
        {
          id: "curations",
          href: "/notes/curations",
          label: { en: "Curations & Reading List", zh: "展陈观察与个人书架" },
          caption: {
            en: "Exhibitions, strategy notes & books",
            zh: "美术馆笔记、博弈思考与书单",
          },
        },
      ],
    },
    {
      id: "about",
      href: "/about",
      label: { en: "About", zh: "关于" },
    },
  ],
  seo: {
    title:
      "By Eddy Liu | Policy Research, Fieldwork & Empirical Tools",
    ogTitle:
      "By Eddy Liu | Policy Research, Fieldwork & Empirical Tools",
    description:
      "Haoyi (Eddy) Liu (刘浩一) — Policy research, cross-border commercial fieldwork, and empirical research tools. Working across APAC and North America.",
    keywords: [
      "By Eddy Liu",
      "byeddyliu.com",
      "Eddy Liu",
      "Haoyi Liu",
      "刘浩一",
      "Policy Researcher",
      "Cross-Border Fieldwork",
      "Brown University MPA",
      "UC Davis",
      "Diplosync",
      "OSINT Nexus",
      "Costs of War",
    ],
  },
};
