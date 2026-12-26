import type { Metadata } from "next";
import "./globals.css";
import { DEVELOPER_URL, SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Leafront | Free business website templates",
  description:
    "Free business website templates with separate pages for services, prices, story and contact. Preview the full site and download it as a Next.js project.",
  keywords: [
    "free business website templates",
    "next.js website templates",
    "tailwind css templates",
    "small business website",
  ],
  authors: [{ name: "Bhathiya", url: DEVELOPER_URL }],
  applicationName: "Leafront",
  openGraph: {
    type: "website",
    siteName: "Leafront",
    title: "Leafront | Free business website templates",
    description: "Complete business websites you can preview in full, download and make your own.",
    url: SITE_URL,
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
      <body className="bg-[#0B0C10] text-zinc-100 antialiased selection:bg-green-500/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
