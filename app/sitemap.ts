import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";

// Previews show sample businesses and are kept out of search results.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }];
}
