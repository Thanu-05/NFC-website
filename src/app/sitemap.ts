import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { products } from "@/data/products";

const routes = ["", "/shop", "/individuals", "/business", "/how-it-works", "/our-story", "/contact", "/faq", "/shipping-returns", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}`, lastModified: now, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: `${site.url}/shop/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
