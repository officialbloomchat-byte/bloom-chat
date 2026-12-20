import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

// Set the public origin at build time; never derive canonical URLs from request hosts.
const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain);
if (!['http:', 'https:'].includes(configuredUrl.protocol) || configuredUrl.username || configuredUrl.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) public site URL");
}
// Vercel redirects the apex domain to www. Keep SEO URLs on the serving host,
// including builds that still have the previous apex URL in their environment.
if (configuredUrl.hostname === "bloomchat.in") {
  configuredUrl.hostname = "www.bloomchat.in";
  configuredUrl.protocol = "https:";
  configuredUrl.port = "";
}
export const siteUrl = configuredUrl.origin;
export const isIndexable = process.env.SEO_INDEXABLE !== "false"
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteUrl}/`).toString();
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const image = {
    url: absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
    alt: "Bloom Chat — meet, chat and connect",
  };
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
