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

export interface GalleryImageItem {
  src: string;
  caption_en: string;
  caption_zh: string;
}

export const UCIRCLE_GALLERY_IMAGES: GalleryImageItem[] = [
  {
    src: "/images/ventures/ucircle-email-gate.jpg",
    caption_en:
      "Mandatory academic email verification screen (@ucl.ac.uk / .edu) keeping commercial spam bots out of campus mutual-aid channels.",
    caption_zh:
      "Ucircle 小程序学术邮箱（@ucl.ac.uk / .edu）强制验证码登录界，拦截非在校商业号与刷屏机器人。",
  },
  {
    src: "/images/ventures/ucircle-517-post.jpg",
    caption_en:
      "Authentic campus plaza feed showing a single second-hand post reaching 517 organic views within 5 days inside the UCL cohort.",
    caption_zh:
      "UCL 校区广场页实景：一条学生闲置二手帖在发布 5 天内获得 517 次纯自然校内浏览。",
  },
  {
    src: "/images/ventures/ucircle-merchants-ucl.jpg",
    caption_en:
      "Location-sorted London Bloomsbury merchant directory (<300m to 561m from UCL) paired with £3/yr digital CSSA card perks.",
    caption_zh:
      "按距 UCL 步行距离（<300m–561m）排序的伦敦 Bloomsbury 周边商家目录与 £3/年数字学联卡核销入口。",
  },
  {
    src: "/images/ventures/ucircle-course-groups.jpg",
    caption_en:
      "Course-code and A–Z faculty group index (AMER0010–0039) replacing fragmented ad-hoc WeChat group QR hunts.",
    caption_zh:
      "按具体课程号（如 AMER0010–0039）组织的课友群索引，解决新生人工爬群查找同课同学的痛点。",
  },
  {
    src: "/images/ventures/ucircle-modular-poster.jpg",
    caption_en:
      "In-house modular Swiss/Bauhaus campus poster system built for zero-agency-spend, 1-minute localization across campuses.",
    caption_zh:
      "自研瑞士/包豪斯风格模块化校园海报系统，零外包预算实现 1 分钟跨校本地化复用。",
  },
  {
    src: "/images/ventures/ucircle-organic-index.jpg",
    caption_en:
      "WeChat Index telemetry across peak enrollment waves showing a 97.41% organic traffic mix (73.58% Official Account + 23.83% Search + 2.59% Video).",
    caption_zh:
      "开学高峰周期下的微信指数与数据来源后台：73.58% 公众号 + 23.83% 搜一搜 + 2.59% 视频号（累计 97.41% 纯自然流量）。",
  },
];

export const DIPLOSYNC_SCREENSHOTS: GalleryImageItem[] = [];

export const HERO_IMAGE_URL = "/images/editorial/hero-pacific-harbor.jpg";
export const ARCGIS_EMBED_URL =
  "https://storymaps.arcgis.com/stories/56bdb2b46f6f4d4488da74331e7dd6a6";
export const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export const siteConfig: SiteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://byeddyliu.com",
  domain: "byeddyliu.com",
  heroImageUrl: HERO_IMAGE_URL,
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
      en: "Policy Researcher, AI Builder & Cross-Border Strategist — APAC & North America",
      zh: "政策研究者、AI 工具开发者与跨境策略师 — 亚太与北美",
    },
    heroIntro: {
      en: "I study what happens to public policy, cross-border trade, and institutions once they leave the briefing room. Lately I split my weeks between empirical research, primary fieldwork, and small software tools across APAC and North America.",
      zh: "我关注公共政策、跨国贸易与地方机构离开会议室之后的真实运转。这些年往返于亚太与北美之间，做实证研究、产业田野访谈，也顺手写一些自己日常要用的研究小工具。",
    },
  },
  now: {
    updated: "Dec 2026",
    items: [
      {
        label: { en: "Reading", zh: "近期在读" },
        value: {
          en: "Seeing Like a State — James C. Scott",
          zh: "《国家的视角》— James C. Scott",
        },
      },
      {
        label: { en: "Field Notes", zh: "近期田野" },
        value: {
          en: "41 Bay Area AI startups & 4 North American meal-prep brands",
          zh: "旧金山湾区 41 家 AI 初创访谈与 4 家北美预制餐实测",
        },
      },
      {
        label: { en: "Building", zh: "正在开发" },
        value: {
          en: "Diplosync (search-grounded IR synthesis) & OSINT Nexus",
          zh: "Diplosync 国际关系检索工作台与 OSINT Nexus",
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
        zh: "41 家里的 2 家：旧金山湾区 AI 创业生态八个月笔记",
      },
      domain: { en: "Field Notes · AI & Markets", zh: "田野笔记 · AI 与市场" },
      year: "2026",
      summary: {
        en: "Eight months interviewing 41 AI startups across 9 Bay Area industries alongside UC Berkeley, Stanford & VC conversations—finding only 2 self-sustaining businesses while 39 cycled external capital back into infra bills.",
        zh: "历时八个月访谈旧金山湾区 9 个行业共 41 家 AI 初创公司：真正拥有正向现金流的仅 2 家（跨境电商老牌主体），其余 39 家仍依赖融资补贴并循环回流至底层算力成本。",
      },
      imageUrl: "/images/editorial/ventures-sf-bay.jpg",
      caption: {
        en: "Marin Headlands morning fog — from 8 months tracking 41 Bay Area AI teams.",
        zh: "湾区八个月、横跨九个行业 41 家 AI 初创访谈记录。",
      },
    },
    {
      slug: "the-frozen-rice-problem",
      href: "/notes/essays/the-frozen-rice-problem",
      title: {
        en: "The Frozen Rice Problem: NA Meal-Prep",
        zh: "冷冻米饭的物理难题：北美预制餐实测笔记",
      },
      domain: { en: "Field Notes · Consumer & GTM", zh: "田野笔记 · 消费与出海" },
      year: "2026",
      summary: {
        en: "Benchmarking 4 leading North American meal brands (incl. CookUnity & HelloFresh) exposed severe microwave dehydration, ~10-year culinary stagnation, and rigid subscription lock-ins.",
        zh: "实测 CookUnity、HelloFresh 等 4 家北美头部预制餐品牌：冷冻加热脱水、落后亚洲约十年的罐头味觉体验与死板订阅制正构成清晰的新入局突破口。",
      },
      imageUrl: "/images/editorial/research-textile-archive.jpg",
      caption: {
        en: "Hands-on benchmarking across 4 leading North American meal-prep brands.",
        zh: "四家北美头部预制餐品牌冷链物理与风味代差实测。",
      },
    },
    {
      slug: "costs-of-war",
      href: "/research/costs-of-war",
      title: {
        en: "Costs of War: Federal Spending & Employment",
        zh: "战争代价项目：联邦军费与就业乘数空间档案",
      },
      domain: { en: "Research · Brown Watson Institute", zh: "研究 · 布朗大学沃森研究所" },
      year: "2025",
      summary: {
        en: "I audited 1,500+ R records and 500+ Excel tables with our MPA team to turn Dr. Heidi Peltier's defense-spending findings into a live Esri ArcGIS StoryMap and eight Capitol Hill policy one-pagers.",
        zh: "我和布朗 MPA 小组核对了 1,500 多条 R 数据与 500 余张 Excel 表格，把军费与就业效应研究做成线上 ArcGIS StoryMap 和八份单页国会简报。",
      },
      imageUrl: "/images/editorial/research-brown-campus.jpg",
      caption: {
        en: "Providence campus fieldwork & Watson Institute live StoryMap outreach.",
        zh: "布朗大学沃森研究所实证项目与线上 ArcGIS StoryMap 交付。",
      },
    },
    {
      slug: "ucircle",
      href: "/ventures/ucircle",
      title: {
        en: "Ucircle Cross-Border Campus Network",
        zh: "Ucircle 跨境高校实名生态复盘",
      },
      domain: { en: "Venture · 7 US Campuses & UCL", zh: "实践 · 美英 8 校实名网络" },
      year: "2023–2025+",
      summary: {
        en: "0-to-1 cross-border student community behind .edu/.ac.uk gates scaling to 15,000+ users via a 97.41% organic engine—and an honest Aug 2025 unit-economics sunset retrospective.",
        zh: "用学术邮箱准入从 0 到 1 搭建覆盖 15,000+ 实名学生的美英高校网络（97.41% 自然流量引擎），以及 2025 年 8 月因单位经济不可规模化而主动战略归档的真实复盘。",
      },
      imageUrl: "/images/editorial/research-brown-campus.jpg",
      caption: {
        en: "Built across seven US university towns and UCL in Bloomsbury.",
        zh: "覆盖七所美国高校与伦敦大学学院（UCL）的新生实名社区。",
      },
    },
    {
      slug: "fieldwork",
      href: "/ventures/fieldwork",
      title: {
        en: "Fieldwork Dossier: AI Ecosystem & NA Food GTM",
        zh: "一线产业田野档案：湾区 AI 与北美食品 GTM",
      },
      domain: { en: "Fieldwork · SF Bay Area & North America", zh: "田野 · 旧金山湾区与北美" },
      year: "2025–Present",
      summary: {
        en: "Full structured dossier pairing the 41-startup Bay Area cash-flow matrix with the three-friction North America prepared-meals benchmark.",
        zh: "整合 41 家湾区 AI 初创现金流点阵与北美四家预制餐品牌三重结构摩擦的完整田野档案页。",
      },
      imageUrl: "/images/editorial/ventures-sf-bay.jpg",
      caption: {
        en: "Interactive 41-unit dot matrix & three-friction retail benchmark.",
        zh: "含 41 家现金流点阵与北美预制餐三重摩擦对照表。",
      },
    },
    {
      slug: "diplosync",
      href: "/lab/diplosync",
      title: {
        en: "Diplosync — IR Academic Research Workspace",
        zh: "Diplosync · 国际关系研究与长文写作台",
      },
      domain: { en: "Prototype · Google AI Studio", zh: "原型 · Google AI Studio" },
      year: "Jan 2026",
      summary: {
        en: "A personal search-grounded IR research and context-aware policy writing workspace built in Google AI Studio—paired upstream with OSINT Nexus for live open-source collection.",
        zh: "基于 Google AI Studio 搭建的国际关系学术工作台：聚焦检索锚定减少引文幻觉、地缘战略深层推理与长文上下文组织，并与上游 OSINT Nexus 组成双工具研究栈。",
      },
      imageUrl: "/images/editorial/lab-cartography-desk.jpg",
      caption: {
        en: "Built for slower, source-verifiable policy drafting.",
        zh: "为可溯源核验的政策长文与比较阅读而写的研究工具。",
      },
    },
    {
      slug: "south-china-sea",
      href: "/research/south-china-sea",
      title: {
        en: "South China Sea Non-Military Mediation Proposal",
        zh: "致联合国 UNDPPA：南海局势双轨非军事化提案",
      },
      domain: { en: "Policy Memo · UNDPPA Brief", zh: "政策备忘录 · 联合国研究" },
      year: "2024",
      summary: {
        en: "A policy memorandum evaluating neutral UN mediation paired with functional maritime confidence-building measures across a $3.4T/year shipping corridor.",
        zh: "围绕年过境贸易额 3.4 万亿美元的海运走廊，对比双边外交、联合国—东盟中立斡旋与功能性信任建立措施的可行空间。",
      },
      imageUrl: "/images/editorial/research-maritime-dusk.jpg",
      caption: {
        en: "Blue hour across Pacific shipping lanes.",
        zh: "太平洋航道上的蓝调时刻与远海货轮剪影。",
      },
    },
    {
      slug: "dheafrica",
      href: "/ventures/dheafrica",
      title: {
        en: "Brazzaville Medical Supply-Chain Coordination",
        zh: "刚果（布）布拉柴维尔跨国医疗物资交付",
      },
      domain: { en: "Operations · UC Davis & DHEAfrica", zh: "执行 · UC Davis 与 DHEAfrica" },
      year: "2022–2023",
      summary: {
        en: "I worked with UC Davis partners and NGO DHEAfrica to assess clinic equipment compatibility on the ground in Brazzaville before handling freight manifests and customs clearance.",
        zh: "联合加州大学戴维斯分校校内机构与 DHEAfrica，先在布拉柴维尔诊所实地核验电压与耗材规格，再统筹越洋货代与清关交接。",
      },
      imageUrl: "/images/editorial/venture-maritime-port.jpg",
      caption: {
        en: "Coastal freight logistics and port customs paperwork.",
        zh: "越洋医疗物资配载、商业发票核对与目的港清关协同。",
      },
    }
  ],
  contacts: {
    email: "hello@byeddyliu.com",
    linkedin: "https://linkedin.com/in/Liuhy20",
    linkedinLabel: "linkedin.com/in/Liuhy20",
  },
  downloads: {
    cvEnUrl: "/docs/Haoyi-Liu-CV-EN.pdf",
    cvZhUrl: "/docs/Haoyi-Liu-CV-ZH.pdf",
  },
  arcgisEmbedUrl: ARCGIS_EMBED_URL,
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
            zh: "东盟与联合国双轨非军事斡旋提案",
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
            en: "Ucircle Cross-Border Platform",
            zh: "Ucircle 跨境校园平台",
          },
          caption: {
            en: "7 US campuses & UCL · 15,000+ verified users",
            zh: "美英 8 校网络 · 15,000+ 实名用户",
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
            en: "Packaged food research & AI founder interviews",
            zh: "北美快消研究与旧金山 AI 创始人访谈",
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
            en: "UC Davis & Brazzaville clinic execution",
            zh: "戴维斯分校与刚果布拉柴维尔医疗项目",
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
            en: "Diplosync (IR AI Platform)",
            zh: "Diplosync 国际关系 AI 平台",
          },
          caption: {
            en: "Search-grounded geopolitical synthesis",
            zh: "基于检索增强的地缘研究与写作流",
          },
        },
        {
          id: "osint-nexus",
          href: "/lab/osint-nexus",
          label: { en: "OSINT Nexus", zh: "OSINT Nexus 开源情报" },
          caption: {
            en: "Global financial, security & social signals",
            zh: "全球金融、安全与社会动态追踪代理",
          },
        },
        {
          id: "artifacts",
          href: "/lab/artifacts",
          label: {
            en: "Spatial & Editorial Craft",
            zh: "空间叙事与学术编辑工艺",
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
          label: { en: "Essays & Book Reviews", zh: "随笔与深度书评" },
          caption: {
            en: "Bilingual MDX long-form dispatches",
            zh: "田野观察、空间叙事与思想札记",
          },
        },
        {
          id: "curations",
          href: "/notes/curations",
          label: { en: "Curations & Marginalia", zh: "策展、艺评与书单" },
          caption: {
            en: "Art exhibitions, systems & reading list",
            zh: "艺术与展览、博弈策略及个人阅读书单",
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
      "By Eddy Liu | Policy Researcher, AI Builder & Cross-Border Strategist",
    ogTitle:
      "By Eddy Liu | Policy Researcher, AI Builder & Cross-Border Strategist",
    description:
      "Haoyi (Eddy) Liu (刘浩一) — Policy Researcher, AI Builder & Cross-Border Strategist based across APAC & North America. Brown University MPA & UC Davis BA.",
    keywords: [
      "By Eddy Liu",
      "byeddyliu.com",
      "Eddy Liu",
      "Haoyi Liu",
      "刘浩一",
      "Policy Researcher",
      "AI Builder",
      "Cross-Border Strategist",
      "Brown University MPA",
      "UC Davis",
      "Diplosync",
      "OSINT Nexus",
      "Costs of War",
    ],
  },
};
