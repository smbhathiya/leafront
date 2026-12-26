import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leafront: Free business website templates",
    short_name: "Leafront",
    description:
      "Free multi-page business website templates. Preview the full site and download it as a Next.js project.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0B0C10",
    theme_color: "#0B0C10",
    lang: "en",
    categories: ["business", "productivity", "developer"],
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
