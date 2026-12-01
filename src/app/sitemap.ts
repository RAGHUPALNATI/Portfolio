import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/projects`, priority: 0.9 },
    { url: `${site.url}/blog`, priority: 0.8 },
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
