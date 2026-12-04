import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import researchData from "@/data/research.json";
import venturesData from "@/data/ventures.json";
import labData from "@/data/lab.json";
import { getAllNotes } from "@/lib/notes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticPaths = [
    "/",
    "/research/",
    "/research/papers/",
    "/ventures/",
    "/lab/",
    "/notes/",
    "/notes/essays/",
    "/notes/curations/",
    "/about/",
  ];

  const dynamicPaths = [
    ...researchData.caseStudies.map((c) => `/research/${c.slug}/`),
    ...venturesData.projects.map((p) => `/ventures/${p.slug}/`),
    ...labData.artifacts.map((a) => `/lab/${a.slug}/`),
    ...getAllNotes().map((n) => `/notes/essays/${n.slug}/`),
  ];

  return [...staticPaths, ...dynamicPaths].map((routePath) => ({
    url: `${baseUrl}${routePath}`,
    lastModified: now,
    changeFrequency: routePath === "/" ? "weekly" : "monthly",
    priority: routePath === "/" ? 1 : 0.8,
  }));
}
