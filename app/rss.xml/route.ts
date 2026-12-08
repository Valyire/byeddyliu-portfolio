import { getAllNotes } from "@/lib/notes";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const notes = getAllNotes();
  const buildDate =
    notes.length > 0
      ? new Date(`${notes[0].date}T00:00:00Z`).toUTCString()
      : new Date().toUTCString();

  const itemsXml = notes
    .map((post) => {
      const link = `${baseUrl}/notes/essays/${post.slug}/`;
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
      const title = `${post.title_en} · ${post.title_zh}`;
      const description = `${post.summary_en}\n\n${post.summary_zh}`;
      const category = `${post.category} / ${post.category_zh}`;

      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(category)}</category>
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>By Eddy Liu — Notes &amp; Essays (byeddyliu.com)</title>
    <link>${escapeXml(baseUrl)}/notes/essays/</link>
    <description>Bilingual policy notes, Bay Area and North American commercial fieldwork, and empirical method essays by Haoyi (Eddy) Liu / 刘浩一.</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${escapeXml(baseUrl)}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
