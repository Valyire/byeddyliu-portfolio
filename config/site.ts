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

export const DIPLOSYNC_SCREENSHOTS: GalleryImageItem[] = [];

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
      slug: "two-out-of-forty-one",
      href: "/notes/essays/two-out-of-forty-one",
      title: {
        en: "Two Out of Forty-One: Bay Area AI Field Notes",
        zh: "41 家里的 2 家：旧金山湾区 AI 初创田野笔记",
      },
      domain: { en: "Field Notes · AI & Markets", zh: "田野笔记 · AI 与市场" },
      year: "2026",
      summary: {
        en: "Eight months of primary interviews across 41 AI startups spanning nine industries in the San Francisco Bay Area: only 2 generated positive operating cash flow, while 39 relied on external venture and compute subsidies.",
        zh: "历时八个月访谈旧金山湾区九个行业 41 家 AI 初创公司：仅 2 家保有正向经营现金流，其余 39 家依赖外部融资补贴算力成本。",
      },
      imageUrl: "",
      caption: {
        en: "Field interviews across nine Bay Area industries (2025–2026).",
        zh: "湾区九大行业一线访谈记录。",
      },
    },
    {
      slug: "the-frozen-rice-problem",
      href: "/notes/essays/the-frozen-rice-problem",
      title: {
        en: "The Frozen Rice Problem: NA Meal-Prep",
        zh: "冷冻米饭的物理约束：北美预制餐实测观察",
      },
      domain: { en: "Field Notes · Consumer & GTM", zh: "田野笔记 · 消费品出海" },
      year: "2026",
      summary: {
        en: "Comparative benchmarking across four North American prepared-meal services, including CookUnity and HelloFresh, examining microwave grain dehydration, culinary lag, and subscription lock-in.",
        zh: "对 CookUnity、HelloFresh 等四家北美预制餐品牌的实测对照，拆解复热脱水、风味研发滞后与定期订阅摩擦。",
      },
      imageUrl: "",
      caption: {
        en: "Empirical kitchen tests across four North American meal-prep services.",
        zh: "四家北美预制餐品牌实测对比。",
      },
    },
    {
      slug: "costs-of-war",
      href: "/research/costs-of-war",
      title: {
        en: "Costs of War: Federal Spending & Employment",
        zh: "战争代价项目：联邦军费支出与就业比较",
      },
      domain: { en: "Research · Brown Watson Institute", zh: "研究 · 布朗大学沃森研究所" },
      year: "2025",
      summary: {
        en: "Audited 1,500+ R records and 500+ Excel series against primary Watson Institute tables to publish a three-part Esri ArcGIS StoryMap and eight Capitol Hill policy one-pagers.",
        zh: "核验 1,500 余条 R 记录与 500 余张 Excel 统计表，将沃森研究所防务支出数据整理为三章节 Esri ArcGIS StoryMap 与八份国会山政策简报。",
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
        en: "Ucircle Cross-Border Campus Network",
        zh: "Ucircle 跨境高校社区实名网络",
      },
      domain: { en: "Venture · 7 US Campuses & UCL", zh: "实践 · 美英 8 所高校" },
      year: "2023–2025",
      summary: {
        en: "0-to-1 student platform built behind .edu and .ac.uk email verification, reaching 15,000+ users via a 97.41% organic traffic mix before winding down standalone operations after an August 2025 unit-economics review.",
        zh: "基于 .edu 与 .ac.uk 学术邮箱认证设立的留学生平台，自然流量占比 97.41%、累计覆盖 15,000+ 实名用户；2025 年 8 月完成单位经济核算后主动归档。",
      },
      imageUrl: "",
      caption: {
        en: "Founder retrospective documenting architecture, metrics, and strategic sunset.",
        zh: "包含三层架构、实证数据与 2025 年归档复盘。",
      },
    },
    {
      slug: "fieldwork",
      href: "/ventures/fieldwork",
      title: {
        en: "Fieldwork Dossier: Bay Area AI & NA Food GTM",
        zh: "产业田野档案：湾区 AI 生态与北美预制餐实测",
      },
      domain: { en: "Fieldwork · SF Bay Area & North America", zh: "田野 · 旧金山湾区与北美" },
      year: "2025–2026",
      summary: {
        en: "Structured empirical dossier pairing the 41-startup Bay Area cash-flow dot matrix with a three-axis product benchmark across North American prepared meals.",
        zh: "整合 41 家湾区初创现金流点阵与北美四家预制餐品牌三重结构摩擦的田野档案。",
      },
      imageUrl: "/images/editorial/pacific-coast.jpg",
      caption: {
        en: "Northern California coastline along the Pacific corridor.",
        zh: "北加州太平洋海岸线实拍。",
      },
    },
    {
      slug: "diplosync",
      href: "/lab/diplosync",
      title: {
        en: "Diplosync — IR Academic Research Workspace",
        zh: "Diplosync · 国际关系研究与写作原型",
      },
      domain: { en: "Prototype · Google AI Studio", zh: "原型 · Google AI Studio" },
      year: "Jan 2026",
      summary: {
        en: "A personal research prototype built in Google AI Studio in January 2026 to ground international relations drafts in retrieved primary sources rather than unverified model memory.",
        zh: "2026 年 1 月在 Google AI Studio 搭建的个人研究原型，用于解决国际关系写作中的引文漂移与上下文割裂。",
      },
      imageUrl: "",
      caption: {
        en: "Downstream IR reasoning paired with OSINT Nexus collection.",
        zh: "与上游 OSINT Nexus 配合使用的研究工具。",
      },
    },
    {
      slug: "south-china-sea",
      href: "/research/south-china-sea",
      title: {
        en: "South China Sea Non-Military Mediation Proposal",
        zh: "致联合国 UNDPPA：南海局势非军事化政策备忘录",
      },
      domain: { en: "Policy Memo · UNDPPA Brief", zh: "政策备忘录 · 联合国研究" },
      year: "2024",
      summary: {
        en: "Senior policy memorandum evaluating neutral UN-ASEAN mediation alongside functional maritime confidence-building measures across a $3.4T/year shipping corridor.",
        zh: "针对年贸易额 3.4 万亿美元的航运通道，对比分析双边外交、联合国—东盟中立调解与非军事信任建立措施。",
      },
      imageUrl: "",
      caption: {
        en: "48-hour policy crisis memorandum drafted at Brown University.",
        zh: "布朗大学 MPA 限时政策分析备忘录。",
      },
    },
    {
      slug: "dheafrica",
      href: "/ventures/dheafrica",
      title: {
        en: "DHEAfrica Medical Supply-Chain Coordination",
        zh: "DHEAfrica 跨国医疗物资供应链协调",
      },
      domain: { en: "Operations · UC Davis & DHEAfrica", zh: "执行 · UC Davis 与 DHEAfrica" },
      year: "2022–2023",
      summary: {
        en: "Community mobilization across UC Davis Brick Seminar, ASUCD, Student Health, AggieSurplus, and local churches alongside Dr. Adelard Lilimo for consolidated medical freight to Congolese clinics.",
        zh: "继与 Dr. Adelard Lilimo 在戴维斯本地社区结识后，统筹 UC Davis Brick Seminar、ASUCD、校医院、AggieSurplus 与本地教堂资源，完成发往刚果合作医疗机构的集拼货运与清关交付。",
      },
      imageUrl: "",
      caption: {
        en: "Consolidated medical freight coordination between Davis community partners and Congolese medical institutions.",
        zh: "戴维斯社区与校内多机构联动发往刚果合作医疗机构的物资交付项目。",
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
            en: "South China Sea UN Policy Memo",
            zh: "南海局势联合国政策备忘录",
          },
          caption: {
            en: "UNDPPA Mediation & Confidence-Building",
            zh: "东盟与联合国非军事斡旋提案",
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
