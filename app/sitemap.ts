import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://astroanikita.in/", changeFrequency: "monthly", priority: 1 },
    ...SERVICE_PAGES.map((p) => ({
      url: `https://astroanikita.in/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
