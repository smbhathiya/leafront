import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";
import { TEMPLATES } from "../lib/templates/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...TEMPLATES.map((t) => ({
      url: `${SITE_URL}/studio/${t.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
