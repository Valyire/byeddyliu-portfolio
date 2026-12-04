export type BilingualText = {
  en: string;
  zh: string;
};

export interface NavItem {
  id: string;
  index: string;
  href: string;
  label: BilingualText;
}

export interface AdvisoryTrack {
  id: "track-a" | "track-b";
  code: string;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  highlights: {
    en: string[];
    zh: string[];
  };
  cta: BilingualText;
  accent: "crimson" | "gold";
}

export interface SiteConfig {
  siteUrl: string;
  domain: string;
  heroImageUrl: string;
  person: {
    name: BilingualText;
    brandDisplay: string;
    monogram: string;
    positioning: BilingualText;
    credentials: {
      en: string[];
      zh: string[];
    };
    heroTagline: BilingualText;
    heroHeadline: BilingualText;
    heroSubheadline: BilingualText;
    statusPill: BilingualText;
    availabilityBadge: BilingualText;
    locationTag: BilingualText;
  };
  contacts: {
    email: string;
    secondaryEmail: string;
    linkedin: string;
    linkedinLabel: string;
    /**
     * Anti-scraper phone tuples: never rendered as plaintext in SSR HTML.
     * Assembled client-side only after explicit click-to-reveal.
     */
    phones: {
      cn: {
        label: BilingualText;
        parts: readonly [string, string, string, string];
      };
      us: {
        label: BilingualText;
        parts: readonly [string, string, string, string];
      };
    };
  };
  downloads: {
    cvEnUrl: string;
    cvZhUrl: string;
    portfolioUrl: string;
  };
  /**
   * Paste your live Esri ArcGIS StoryMaps embed URL here (e.g. "https://storymaps.arcgis.com/stories/...")
   * Leave empty "" to render the interactive 3-Part executive spatial preview fallback.
   */
  arcgisEmbedUrl: string;
  /**
   * Web3Forms free client-side submission endpoint & placeholder access key.
   * Get your free key at https://web3forms.com/ and replace WEB3FORMS_ACCESS_KEY below.
   */
  web3formsAccessKey: string;
  web3formsEndpoint: string;
  nav: NavItem[];
  advisoryTracks: AdvisoryTrack[];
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
    brandDisplay: "Haoyi (Eddy) Liu · 刘浩一",
    monogram: "EL",
    positioning: {
      en: "Bilingual Cross-Border Growth Strategist & Market/Policy Intelligence Consultant | Brown University MPA | UC Davis BA (IR) | Ucircle Co-Founder & Equity Partner",
      zh: "中英双语跨境增长策略师 & 市场与政策情报顾问 | 布朗大学 MPA | 加州大学戴维斯分校国际关系学士 | Ucircle 联合创始人及权益合伙人",
    },
    credentials: {
      en: [
        "Brown University MPA",
        "UC Davis BA (IR)",
        "Ucircle Co-Founder & Equity Partner",
      ],
      zh: [
        "布朗大学公共事务硕士 (MPA)",
        "UC Davis 国际关系学士",
        "Ucircle 联合创始人 & 权益合伙人",
      ],
    },
    heroTagline: {
      en: "Haoyi (Eddy) Liu · 刘浩一 — Cross-Border Growth Strategy, Market & Spatial Intelligence.",
      zh: "刘浩一 · Haoyi (Eddy) Liu — 跨境增长策略、市场情报与空间数据叙事。",
    },
    heroHeadline: {
      en: "Bridging Cross-Border Growth Funnels, Policy Intelligence & Geospatial Storytelling.",
      zh: "连接跨境商业增长漏斗、政策情报分析与空间数据叙事。",
    },
    heroSubheadline: {
      en: "From 0-to-1 scaling 15,000+ verified overseas users and 97.41% organic acquisition funnels to Capitol Hill policy briefs, Esri ArcGIS StoryMaps, and Bay Area AI ecosystem due diligence.",
      zh: "兼具从0到1构建15,000+真实海外用户生态与97.41%自然流量增长引擎的实战操盘经验，以及国会山政策简报、Esri ArcGIS 空间叙事与硅谷 AI 生态一手尽调能力。",
    },
    statusPill: {
      en: "HK TTPS Visa Approved (No Sponsorship Required)",
      zh: "香港高才通（TTPS）签证已获批（无需雇主担保）",
    },
    availabilityBadge: {
      en: "HK TTPS Visa Approved · Available in 1 Week",
      zh: "香港高才通已获批 · 1周内可到岗",
    },
    locationTag: {
      en: "Hong Kong · Greater Bay Area · Global Remote",
      zh: "中国香港 · 大湾区 · 全球远程协同",
    },
  },
  contacts: {
    email: "hello@byeddyliu.com",
    secondaryEmail: "toread001s@gmail.com",
    linkedin: "https://linkedin.com/in/Liuhy20",
    linkedinLabel: "linkedin.com/in/Liuhy20",
    phones: {
      cn: {
        label: { en: "CN Mobile / WeChat", zh: "中国内地手机 / 微信" },
        parts: ["+86", "188", "6751", "4971"],
      },
      us: {
        label: { en: "US Direct", zh: "美国直线" },
        parts: ["+1", "814", "954", "9079"],
      },
    },
  },
  downloads: {
    // Place your exported PDF files inside /public/docs/ or paste external CDN/Drive links
    cvEnUrl: "/docs/Haoyi-Liu-CV-EN.pdf",
    cvZhUrl: "/docs/Haoyi-Liu-CV-ZH.pdf",
    portfolioUrl: "/docs/Haoyi-Liu-Executive-Brief.pdf",
  },
  arcgisEmbedUrl: ARCGIS_EMBED_URL,
  web3formsAccessKey: WEB3FORMS_ACCESS_KEY,
  web3formsEndpoint: WEB3FORMS_ENDPOINT,
  nav: [
    {
      id: "dashboard",
      index: "01",
      href: "/#dashboard",
      label: { en: "Profile", zh: "履历与实证" },
    },
    {
      id: "playbooks",
      index: "02",
      href: "/#playbooks",
      label: { en: "Playbooks", zh: "增长操盘" },
    },
    {
      id: "spatial",
      index: "03",
      href: "/#spatial",
      label: { en: "Spatial", zh: "空间与情报" },
    },
    {
      id: "dispatch",
      index: "04",
      href: "/dispatch",
      label: { en: "Dispatch", zh: "深度专栏" },
    },
    {
      id: "advisory",
      index: "05",
      href: "/#advisory",
      label: { en: "Advisory", zh: "合作矩阵" },
    },
  ],
  advisoryTracks: [
    {
      id: "track-a",
      code: "TRACK A",
      badge: {
        en: "HK TTPS Approved · 1-Week Onboarding",
        zh: "香港高才通已获批 · 1周内到岗",
      },
      title: {
        en: "Full-Time Strategic, Growth & Public Affairs Roles",
        zh: "全职战略、跨境增长及公共事务/市场情报岗位",
      },
      subtitle: {
        en: "Hong Kong / Greater Bay Area / Global Hybrid",
        zh: "中国香港 / 粤港澳大湾区 / 全球混合办公",
      },
      highlights: {
        en: [
          "Cross-border user acquisition, funnel architecture & high-ticket conversion SOPs",
          "Public affairs, regulatory intelligence, ESG policy & executive briefings",
          "Zero visa sponsorship friction — immediate Hong Kong work authorization",
        ],
        zh: [
          "擅长跨境增长漏斗架构、自然流量 SEO 与高客单私域转化 SOP",
          "具备公共事务、合规政策情报、ESG 实证研究与高管简报输出能力",
          "持有香港高才通签证，无需雇主担保，可 1 周内快速入职",
        ],
      },
      cta: {
        en: "Schedule Executive Interview",
        zh: "预约高管面试 / 岗位沟通",
      },
      accent: "crimson",
    },
    {
      id: "track-b",
      code: "TRACK B",
      badge: {
        en: "Project & Retainer Advisory",
        zh: "独立项目制 / 顾问制合作",
      },
      title: {
        en: "Cross-Border GTM, OSINT Due Diligence & ArcGIS Data Storytelling",
        zh: "跨境 GTM 出海咨询、开源情报尽调与 ArcGIS 空间数据叙事",
      },
      subtitle: {
        en: "For Founders, Venture Funds, Think Tanks & Education Brands",
        zh: "面向出海品牌、风险投资基金、研究智库及国际教育机构",
      },
      highlights: {
        en: [
          "HK Mandarin & North America GTM playbooks, Xiaohongshu & WeCom MQL architecture",
          "Primary founder interviews, AI/consumer competitive mapping & regulatory risk briefs",
          "Executive Esri ArcGIS StoryMaps & board-ready policy/market visualization",
        ],
        zh: [
          "香港及北美市场 GTM 策略、小红书搜索拦截与企微 MQL 筛客系统搭建",
          "AI 及消费赛道一手创始人访谈、竞品矩阵与 FDA/跨境合规风控简报",
          "Esri ArcGIS StoryMaps 交互式空间叙事与决策层可视化报告定制",
        ],
      },
      cta: {
        en: "Scope an Advisory Mandate",
        zh: "发起项目合作 / 咨询委托",
      },
      accent: "gold",
    },
  ],
  seo: {
    title:
      "By Eddy Liu | Cross-Border Growth Strategy, Market & Spatial Intelligence",
    ogTitle:
      "By Eddy Liu | Cross-Border Growth Strategy, Market & Spatial Intelligence",
    description:
      "Haoyi (Eddy) Liu (刘浩一) — Bilingual Cross-Border Growth Strategist & Market/Policy Intelligence Consultant. Brown University MPA, UC Davis BA (IR), Ucircle Co-Founder & Equity Partner. HK TTPS Visa Approved.",
    keywords: [
      "By Eddy Liu",
      "byeddyliu.com",
      "Haoyi Liu",
      "Eddy Liu",
      "刘浩一",
      "Cross-Border Growth Strategist",
      "Policy Intelligence",
      "Spatial Intelligence",
      "Brown University MPA",
      "UC Davis",
      "Ucircle",
      "HK TTPS",
      "ArcGIS StoryMaps",
    ],
  },
};
