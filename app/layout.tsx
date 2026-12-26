import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LaunchCraft — Free Open-Source Business Website Templates & Next.js Generator",
  description:
    "Browse 30 modern, non-generic website templates across 10 business types. Customize your business data live and download a complete, MIT-licensed Next.js project as a ZIP file — 100% free.",
  keywords: [
    "open source website templates",
    "next.js business templates",
    "free landing page generator",
    "MIT license nextjs templates",
    "tailwind css business templates",
    "download nextjs project zip",
  ].join(", "),
  authors: [{ name: "LaunchCraft Open Source" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#06070A] text-zinc-100 antialiased selection:bg-violet-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
