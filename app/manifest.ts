import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LaunchCraft — Business Website Templates",
    short_name: "LaunchCraft",
    description:
      "Browse 30 business website templates, customize them live, and download a complete Next.js project.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#050609",
    theme_color: "#050609",
    lang: "en",
    categories: ["business", "productivity", "developer"],
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
