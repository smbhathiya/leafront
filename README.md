<p align="center">
  <img src="./app/icon.svg" alt="" width="72" height="72">
</p>

<h1 align="center">Leafront</h1>

<p align="center">
  Free business website templates. Pick a design, look through the full site, and download it to make your own.
</p>

<p align="center">
  <a href="#templates">Templates</a> ·
  <a href="#use-a-template">Use a template</a> ·
  <a href="#run-it-locally">Run it locally</a> ·
  <a href="#add-a-template">Add a template</a>
</p>

| | |
| --- | --- |
| ![Noir Tasting Room](./public/templates/restaurant-noir-tasting.webp) | ![Serene Clinical](./public/templates/healthcare-serene-clinical.webp) |
| ![Swiss Brutalist](./public/templates/agency-swiss-brutalist.webp) | ![Obsidian Kinetic](./public/templates/saas-obsidian-kinetic.webp) |

## What it does

- **Complete websites:** every template has a home page plus separate pages for services, prices, story, FAQ and contact. Most also give each service, project, property or product a page of its own.
- **Different layouts:** each template combines its own menu, opening, page layouts and footer, not just its own colors.
- **Preview:** open any template as a full website and visit every page before you choose it.
- **Light and dark:** every template has a light mode. Templates designed dark have both, with a switch for visitors that you can turn off with `appearance` in `data/siteData.ts`.
- **Ready for search engines:** each page has its own title, description, canonical link, link preview and structured data, and the site has a sitemap and robots file.
- **Download:** get a complete Next.js project as a ZIP, with a real route for every page. All the text, prices, photos and colors are in one file, `data/siteData.ts`.

## Templates

| Business | Designs |
| --- | --- |
| AI & SaaS Startups | Obsidian Kinetic, Ivory Editorial, Terminal Grid |
| Restaurants & Cafes | Noir Tasting Room, Matcha & Clay, Neon Izakaya |
| Creative & Digital Agencies | Swiss Brutalist, Velvet Motion, Gallery Minimal |
| Real Estate & Architecture | Marble & Bronze, Architectural Monograph, Skyline Estates |
| Health, Medical & MedSpa | Serene Clinical, Lumière MedSpa, Precision Dental |
| Fitness, Gym & Wellness | Kinetic Iron, Solstice Studio, Cryo Recovery Lab |
| E-Commerce & D2C Brands | Atelier Flagship, Hardware Launch, Botanical Apothecary |
| Law, Finance & Consulting | Sovereign Advisory, Ledger Precision, Monolith Legal |
| Education & Coaching | Cohort Academy, Executive Mentor, Maker Workshop |
| Hospitality, Travel & Events | Sanctuary Resort, Horizon Summit, Nomad Expeditions |

## Use a template

1. Open a template, look through its pages and click **Download**.
2. Unzip it, then run `npm install` and `npm run dev` in its folder.
3. Put your own text, prices, photos and colors in `data/siteData.ts`.
4. Set your web address in `siteUrl` in the same file before you publish, so search engines and link previews use the right one.

Each download has its own README with its pages, how to change them and how to publish.

## Run it locally

You need Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Build for production |
| `pnpm start` | Run the production build |
| `pnpm lint` | Check the code |
| `pnpm capture` | Retake the gallery screenshots (needs Chrome or Edge and the site running) |

Built with Next.js, React, TypeScript and Tailwind CSS.

Before you put your own copy of Leafront online, set its address in `lib/site.ts`. The sitemap, robots file and link previews use it.

## Project structure

```text
app/                    Pages: gallery, previews and the export API
components/gallery/     Home page
components/preview/     Shows a template as a full website
components/templates/   The templates
components/templates/site/  Menus, openings, page layouts, footers, page list and SEO
lib/templates/          Template list, business types and sample content
lib/exporter/           Builds the downloadable ZIP
lib/site.ts             Site address and links
scripts/                Takes the gallery screenshots
public/templates/       Gallery screenshots
```

## Add a template

1. Create `components/templates/<business>/<TemplateName>.tsx`. It sets the colors, fonts and logo, picks the menu, footer and inner page layouts from `components/templates/site`, and builds its own home page. Any existing template is a good starting point. Only this file, `shared.tsx` and `site/` go into the download, so don't import anything else.
2. Add its details to `lib/templates/registry.ts`.
3. Add it to the list in `components/templates/TemplateRenderer.tsx`.
4. With the site running, take its screenshot: `pnpm capture <template-id>`.

It then appears in the gallery, the previews and the export.

Which pages a business type has, and their addresses, is set in `components/templates/site/pages.ts`.

## License

Leafront is free to use, change and sell under the [MIT License](./LICENSE). If you share the code, keep the `LICENSE` file with it. You don't need to credit Leafront on websites you make with it, and your own text, photos and branding stay yours.

The sample photos load from [Unsplash](https://unsplash.com/license) and have their own license. So do the icons, from [Lucide](https://lucide.dev/license), and the fonts, from [Google Fonts](https://fonts.google.com). The sample businesses, reviews and figures are made up, so replace them before you publish a site.

Developed by [bhathiya.dev](https://bhathiya.dev).
