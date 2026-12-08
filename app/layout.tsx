import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Noto_Sans_SC,
  Noto_Serif_SC,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif-en",
});

const notoSerifSc = Noto_Serif_SC({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-serif-zh",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-en",
});

const notoSansSc = Noto_Sans_SC({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-sans-zh",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["300", "400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: "%s | By Eddy Liu",
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  authors: [
    { name: siteConfig.person.brandDisplay, url: siteConfig.contacts.linkedin },
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "zh_CN",
    url: siteConfig.siteUrl,
    siteName: "By Eddy Liu (byeddyliu.com)",
    title: siteConfig.seo.ogTitle,
    description: siteConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.ogTitle,
    description: siteConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('byeddyliu_theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = `${cormorantGaramond.variable} ${notoSerifSc.variable} ${plusJakartaSans.variable} ${notoSansSc.variable} ${jetbrainsMono.variable}`;

  return (
    <html lang="en" className={fontClasses} suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="By Eddy Liu — Notes & Essays"
          href="/rss.xml"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#161615] dark:bg-[#111110] dark:text-[#EFECE6] antialiased selection:bg-[#7C2D36]/15 selection:text-[#7C2D36] dark:selection:bg-[#C05A66]/25 dark:selection:text-[#EFECE6]">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
