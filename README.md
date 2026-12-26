<p align="center">
  <img src="./app/icon.svg" alt="" width="72" height="72">
</p>

<h1 align="center">Leafront</h1>

<p align="center">
  Free business website templates. Pick a design, make it yours in the browser, and download the finished site.
</p>

<p align="center">
  <a href="#templates">Templates</a> ·
  <a href="#run-it-locally">Run it locally</a> ·
  <a href="#add-a-template">Add a template</a>
</p>

| | |
| --- | --- |
| ![Noir Tasting Room](./public/templates/restaurant-noir-tasting.webp) | ![Serene Clinical](./public/templates/healthcare-serene-clinical.webp) |
| ![Swiss Brutalist](./public/templates/agency-swiss-brutalist.webp) | ![Obsidian Kinetic](./public/templates/saas-obsidian-kinetic.webp) |

## What it does

- **Preview:** open any template as a full website before you choose it.
- **Customize:** change the name, colors, text, photos, services, prices, reviews, FAQs, contact details and SEO, and see the page update on desktop, tablet and phone sizes.
- **Light and dark:** every template has a light mode. Templates designed dark have both, with a switch for visitors that you can turn off.
- **Download:** get a complete Next.js project as a ZIP. All your content is in one file, `data/siteData.ts`.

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

## Project structure

```text
app/                    Pages: gallery, Studio, previews and the export API
components/gallery/     Home page
components/studio/      Editor and live preview
components/templates/   The templates, plus the sections they share (shared.tsx)
lib/templates/          Template list, business types and sample content
lib/exporter/           Builds the downloadable ZIP
public/templates/       Gallery screenshots
```

## Add a template

1. Create `components/templates/<business>/<TemplateName>.tsx`. It receives `{ data: BusinessData }`. Use `components/templates/shared.tsx` for the story, reviews, FAQ, contact, mobile menu and light/dark mode. Only these two component files go into the download, so don't import any others.
2. Add its details to `lib/templates/registry.ts`.
3. Add it to the list in `components/templates/TemplateRenderer.tsx`.
4. With the site running, take its screenshot: `pnpm capture <template-id>`.

It then appears in the gallery, the Studio and the export.

## License

Leafront is free to use, change and sell under the [MIT License](./LICENSE). You don't need to credit Leafront on websites you make with it, and your own text, photos and branding stay yours.

The sample photos load from [Unsplash](https://unsplash.com/license) and have their own license. The sample businesses, reviews and figures are made up, so replace them before you publish a site.

Developed by [bhathiya.dev](https://bhathiya.dev).
