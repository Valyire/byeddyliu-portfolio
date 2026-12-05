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

export const HERO_IMAGE_URL = "/images/editorial/hero-pacific-harbor.jpg";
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
        label: { en: "Researching", zh: "手头研究" },
        value: {
          en: "Bay Area AI enterprise adoption & California watershed mandates",
          zh: "旧金山湾区 AI 企业采购门槛与加州流域保护法规",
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
      slug: "costs-of-war",
      href: "/research/costs-of-war",
      title: {
        en: "Costs of War: Federal Spending & Employment",
        zh: "战争代价项目：联邦军费与就业乘数空间档案",
      },
      domain: { en: "Research · Brown Watson Institute", zh: "研究 · 布朗大学沃森研究所" },
      year: "2025",
      summary: {
        en: "I audited 1,500+ R records and 500+ Excel tables with our MPA team to turn Dr. Heidi Peltier's defense-spending findings into a three-part ArcGIS StoryMap and eight Capitol Hill policy one-pagers.",
        zh: "我和布朗 MPA 小组核对了 1,500 多条 R 数据与 500 余张 Excel 表格，把军费与就业效应研究做成三部曲 ArcGIS StoryMap 和八份单页国会简报。",
      },
      imageUrl: "/images/editorial/research-brown-campus.jpg",
      caption: {
        en: "Providence campus fieldwork & Watson Institute empirical outreach.",
        zh: "罗德岛普罗维登斯校园与沃森研究所实证传播工作。",
      },
    },
    {
      slug: "ucircle",
      href: "/ventures/ucircle",
      title: {
        en: "Ucircle Cross-Border Campus Network",
        zh: "Ucircle 美英高校实名学生社区网络",
      },
      domain: { en: "Venture · Hangzhou, Boston & London", zh: "实践 · 杭州、波士顿与伦敦" },
      year: "2023–Present",
      summary: {
        en: "In 2023 I co-founded Ucircle behind mandatory .edu / .ac.uk email verification, growing it to 15,000+ verified students across seven US universities and UCL with 100+ local merchants.",
        zh: "2023 年我参与创立 Ucircle，坚持 .edu / .ac.uk 学术邮箱实名准入，在美英 8 所高校积累了 15,000+ 认证学生与 100+ 本地合作商户。",
      },
      imageUrl: "/images/editorial/research-brown-campus.jpg",
      caption: {
        en: "Built across seven US university towns and UCL in Bloomsbury.",
        zh: "从七所美国大学城延伸至伦敦 UCL 的新生与本地生活网络。",
      },
    },
    {
      slug: "fieldwork",
      href: "/ventures/fieldwork",
      title: {
        en: "San Francisco Bay Area & Consumer Fieldwork",
        zh: "旧金山湾区 AI 与北美消费品牌一线田野",
      },
      domain: { en: "Fieldwork · SF Bay Area & North America", zh: "田野 · 旧金山湾区与北美" },
      year: "2025–Present",
      summary: {
        en: "I interviewed Bay Area AI founders on procurement hurdles alongside retail and FDA compliance audits for packaged-food brands preparing to enter North American supermarkets.",
        zh: "在旧金山湾区访谈 AI 初创创始人了解企业采购与推理毛利，同时为中国预包装食品出海拆解 FDA 合规与北美商超账期。",
      },
      imageUrl: "/images/editorial/ventures-sf-bay.jpg",
      caption: {
        en: "Marin Headlands morning fog — notes written between SF interviews.",
        zh: "马林岬角晨雾——两次旧金山访谈间隙记录下的田野笔记。",
      },
    },
    {
      slug: "diplosync",
      href: "/lab/diplosync",
      title: {
        en: "Diplosync — Search-Grounded IR Workspace",
        zh: "Diplosync · 面向国际关系研究的检索增强工作台",
      },
      domain: { en: "Software · AI Research Tooling", zh: "软件 · 国际关系研究工具" },
      year: "2025–2026",
      summary: {
        en: "I built Diplosync because generic chat models fabricate treaty clauses; it forces primary-source web and treaty lookup before drafting bilingual comparative memos.",
        zh: "因为通用大模型常杜撰条约条款，我开发了 Diplosync：强制在推理前挂载一手条约与智库文献检索，再进入双语对照起草。",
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
    },
    {
      slug: "fast-fashion-framing",
      href: "/research/fast-fashion-framing",
      title: {
        en: "Environmental Framing of Fast Fashion (Pre/Post Covid)",
        zh: "疫情前后全球快时尚的环境媒介叙事变迁",
      },
      domain: { en: "Empirical Study · CSA Conference", zh: "实证论文 · CSA 学术年会" },
      year: "2023",
      summary: {
        en: "With Brianna Rubalcava and Molly McDaniel, I coded 18 international news reports across 20 indicators to track how offshored textile pollution shifted media tone after 2020.",
        zh: "与合作者依据 4 大框架 20 项指标逐句编码 18 篇全球新闻报道，追踪纺织离岸污染议题如何推动媒体在 2020 年后转向严厉批评。",
      },
      imageUrl: "/images/editorial/research-textile-archive.jpg",
      caption: {
        en: "Raw linen and wool study accompanying textile supply-chain coding.",
        zh: "伴随纺织业供应链研究拍摄的原色亚麻与羊毛静物。",
      },
    },
    {
      slug: "osint-nexus",
      href: "/lab/osint-nexus",
      title: {
        en: "OSINT Nexus — Multilingual Signal Workbench",
        zh: "OSINT Nexus · 多语种开源情报监测工作台",
      },
      domain: { en: "Software · Signal Triage", zh: "软件 · 开源情报追踪" },
      year: "2025–2026",
      summary: {
        en: "A Python-backed triage tool I wrote to cluster regulatory gazettes, shipping advisories, and financial disclosures by region without burying analysts in raw feeds.",
        zh: "用 Python 编写的多语种信号聚合台，将各地监管公报、海事通告与金融披露按区域和异常度归档，尽量过滤无意义的标题噪音。",
      },
      imageUrl: "/images/editorial/research-maritime-dusk.jpg",
      caption: {
        en: "Tracking shipping advisories and regulatory inflections across regions.",
        zh: "面向跨境监管与海运异常信号的轻量研判界面。",
      },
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
