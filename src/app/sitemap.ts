import type { MetadataRoute } from "next";
import { experiences } from "@/data/experiences";
import { absoluteUrl, isIndexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  // No fabricated lastModified dates: add one only when tracking actual content edits.
  return ["/", ...experiences.map((item) => item.path), "/privacy", "/terms"].map((path) => ({
    url: absoluteUrl(path),
  }));
}
