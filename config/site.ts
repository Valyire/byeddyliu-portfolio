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

export interface HomePortal {
  id: string;
  index: string;
  href: string;
  imageUrl: string;
  title: BilingualText;
  subtitle: BilingualText;
  kicker: BilingualText;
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
  };
  marquee: {
    en: string;
    zh: string;
  };
  portals: HomePortal[];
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

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2400&q=85";
export const ARCGIS_EMBED_URL = "";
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
      zh: "政策研究者、AI 构建者与跨境策略师 — 亚太与北美",
    },
  },
  marquee: {
    en: "POLICY & EMPIRICAL RESEARCH  ·  AI & OSINT TOOLING  ·  CROSS-BORDER VENTURES  ·  APAC & NORTH AMERICA",
    zh: "实证与公共政策研究  ·  AI 与开源情报工具  ·  跨境商业与社群实践  ·  亚太与北美",
  },
  portals: [
    {
      id: "research",
      index: "01 /",
      href: "/research",
      kicker: { en: "Empirical & Spatial Policy", zh: "实证政策与空间研究" },
      title: { en: "Research", zh: "学术与政策研究" },
      subtitle: {
        en: "Spatial conflict cartography at Brown Watson Institute alongside quantitative environmental and industrial policy archives.",
        zh: "布朗大学沃森研究所空间叙事地图，以及环境治理、供应链与宏观实证研究档案。",
      },
      imageUrl:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=80",
    },
    {
      id: "ventures",
      index: "02 /",
      href: "/ventures",
      kicker: { en: "Platforms & Fieldwork", zh: "商业实践与田野调研" },
      title: { en: "Ventures", zh: "商业实践与田野" },
      subtitle: {
        en: "Cross-border community systems across 7 US campuses and UCL, Bay Area ecosystem interviews, and Congo supply-chain coordination.",
        zh: "横跨美英高校的 Ucircle 跨境生态、旧金山湾区产业田野访谈及刚果医疗供应链协调。",
      },
      imageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
    },
    {
      id: "lab",
      index: "03 /",
      href: "/lab",
      kicker: { en: "Software & Craft", zh: "工具构建与空间工艺" },
      title: { en: "Lab", zh: "数字实验室" },
      subtitle: {
        en: "Diplosync for IR synthesis, OSINT Nexus intelligence workflows, and editorial craft across spatial and academic journals.",
        zh: "面向国际关系研究的 Diplosync、OSINT Nexus 开源情报工作流及空间出版工艺。",
      },
      imageUrl:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80",
    },
    {
      id: "notes",
      index: "04 /",
      href: "/notes",
      kicker: { en: "Essays & Marginalia", zh: "随笔、书评与策展" },
      title: { en: "Notes", zh: "随笔与阅读策展" },
      subtitle: {
        en: "Bilingual long-form essays from North America and APAC fieldwork alongside museum reflections and strategy marginalia.",
        zh: "来自北美与亚太田野的双语随笔、艺术展览笔记、博弈论框架与个人阅读书目。",
      },
      imageUrl:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
    },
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
