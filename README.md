# LaunchCraft — Open-Source Business Website Templates & Next.js Generator

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)

**LaunchCraft** is a 100% free, MIT-licensed open-source platform where anyone can browse **30 unique, modern business website templates across 10 industries**, customize their business data live in the browser, and download a complete, standalone **Next.js 16 + TypeScript + Tailwind CSS v4** project as a `.zip` file.

---

## Features

- **10 Business Categories, 30 Unique Templates** — 3 distinct modern design directions per industry (zero cookie-cutter clones).
- **Live Split-Screen Studio (`/studio/[templateId]`)** — Edit brand name, tagline, accent colors, hero copy, offerings/menu/listings, pricing tiers, contact details, and SEO metadata with instant Desktop / Tablet / Mobile live previews.
- **1-Click Next.js `.zip` Export (`/api/export`)** — Generates a clean, self-contained Next.js project with all customized data in `data/siteData.ts`, exact Google Fonts in `app/layout.tsx`, MIT `LICENSE`, and `README.md`.
- **100% Free & MIT Licensed** — Use personally, commercially, for agencies, or client projects with zero restrictions.

---

## 10 Included Business Categories (30 Templates)

1. **AI & SaaS Startups**: *Obsidian Kinetic*, *Ivory Editorial*, *Terminal Grid*
2. **Restaurants & Cafes**: *Noir Tasting Room*, *Matcha & Clay*, *Neon Izakaya*
3. **Creative & Digital Agencies**: *Swiss Brutalist*, *Velvet Motion*, *Gallery Minimal*
4. **Real Estate & Architecture**: *Marble & Bronze*, *Architectural Monograph*, *Skyline Estates*
5. **Health, Medical & MedSpa**: *Serene Clinical*, *Lumière MedSpa*, *Precision Dental*
6. **Fitness, Gym & Wellness**: *Kinetic Iron*, *Solstice Studio*, *Cryo Recovery Lab*
7. **E-Commerce & D2C Brands**: *Atelier Flagship*, *Hardware Launch*, *Botanical Apothecary*
8. **Law, Finance & Consulting**: *Sovereign Advisory*, *Ledger Precision*, *Monolith Legal*
9. **Education & Coaching**: *Cohort Academy*, *Executive Mentor*, *Maker Workshop*
10. **Hospitality, Travel & Events**: *Sanctuary Resort*, *Horizon Summit*, *Nomad Expeditions*

---

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to browse templates and launch the live Studio.

---

## Contributing New Templates (MIT)

1. Create a self-contained React component under `components/templates/<category>/<TemplateName>.tsx` accepting `{ data: BusinessData }`.
2. Register its metadata in `lib/templates/registry.ts`.
3. Map its dynamic import in `components/templates/TemplateRenderer.tsx`.

That's it — the gallery, live Studio editor, and Next.js `.zip` exporter automatically support your new template!

---

## License

Released under the [MIT License](./LICENSE). Completely free for everyone to use, modify, and distribute.
