import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { stages } from "@/data/stages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/a-propos",
    "/stages",
    "/projets",
    "/competences",
    "/veille",
    "/contact",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const projectPages = projects.map((p) => ({
    url: `${base}/projets/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const stagePages = stages.map((s) => ({
    url: `${base}/stages/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const docsDir = path.join(process.cwd(), "docs");
  const reportSlugs = fs.existsSync(docsDir)
    ? fs
        .readdirSync(docsDir)
        .filter((file) => file.endsWith(".md"))
        .map((file) => file.replace(/\.md$/, ""))
    : [];

  const reportPages = reportSlugs.map((slug) => ({
    url: `${base}/rapports/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...projectPages, ...stagePages, ...reportPages];
}
