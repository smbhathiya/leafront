import fs from "fs";
import path from "path";
import { SimpleZip } from "./simpleZip";
import { GITHUB_URL } from "../site";
import { solid } from "../../components/templates/site/color";
import { allPages, hasDetails, mainPages, pathOf } from "../../components/templates/site/pages";
import { BusinessData, TemplateMeta } from "../templates/types";

function slugify(value: string): string {
  const s = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "business-website";
}

/** Points imports at where the files sit in the exported project. */
function rewriteImports(source: string, types: string): string {
  return source
    .replace(/from\s+["'](?:\.\.\/)+lib\/templates\/types["']/g, `from "${types}"`)
    .replace(/from "\.\.\/(shared|site\/\w+)"/g, (match, file) =>
      types === "../data/types" ? `from "./${file}"` : match
    );
}

function readSource(...parts: string[]): string {
  return fs
    .readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), ...parts), "utf8")
    .replace(/\r\n/g, "\n");
}

/** Code of one page. `depth` is how many folders it sits below "app". */
function pageSource(pagePath: string, depth: number): string {
  const up = "../".repeat(depth + 1);
  return `import Template from "${up}components/Template";
import { StructuredData, pageMetadata } from "${up}components/site/seo";
import { siteData } from "${up}data/siteData";

const path = ${JSON.stringify(pagePath)};

export const metadata = pageMetadata(siteData, path);

export default function Page() {
  return (
    <>
      <StructuredData data={siteData} path={path} />
      <Template data={siteData} path={path} />
    </>
  );
}
`;
}

export async function buildNextProjectZip(
  template: TemplateMeta,
  data: BusinessData
): Promise<{ buffer: Uint8Array; filename: string }> {
  const zip = new SimpleZip();
  const slug = slugify(data.businessName);
  const add = (relPath: string, content: string) =>
    zip.addFile(`${slug}/${relPath}`, content);

  const relativeInsideTemplates = template.componentPath.replace(
    /^components\/templates\//,
    ""
  );
  const componentAbsPath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    "components",
    "templates",
    relativeInsideTemplates
  );
  if (!fs.existsSync(componentAbsPath)) {
    throw new Error(`Template component not found at ${template.componentPath}`);
  }

  const siteDir = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    "components",
    "templates",
    "site"
  );

  // package.json
  const packageJson = {
    name: slug,
    version: "1.0.0",
    private: true,
    scripts: {
      dev: "next dev",
      build: "next build",
      start: "next start",
      lint: "eslint .",
    },
    dependencies: {
      "lucide-react": "^0.556.0",
      next: "^16.5.3",
      react: "^19.3.0",
      "react-dom": "^19.3.0",
    },
    devDependencies: {
      "@tailwindcss/postcss": "^4.3.3",
      "@types/node": "^22.0.0",
      "@types/react": "^19.3.0",
      "@types/react-dom": "^19.3.0",
      eslint: "^9.39.5",
      "eslint-config-next": "^16.5.3",
      tailwindcss: "^4.3.3",
      typescript: "^5.9.3",
    },
  };

  add("package.json", JSON.stringify(packageJson, null, 2) + "\n");

  // next.config.ts
  add(
    "next.config.ts",
    `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
`
  );

  // postcss.config.mjs
  add(
    "postcss.config.mjs",
    `const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
`
  );

  // eslint.config.mjs
  add(
    "eslint.config.mjs",
    `import nextConfig from "eslint-config-next";

const eslintConfig = [...nextConfig];

export default eslintConfig;
`
  );

  // tsconfig.json
  add(
    "tsconfig.json",
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2017",
          lib: ["dom", "dom.iterable", "esnext"],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "preserve",
          incremental: true,
          plugins: [{ name: "next" }],
          paths: {
            "@/*": ["./*"],
          },
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"],
      },
      null,
      2
    ) + "\n"
  );

  // .gitignore
  add(
    ".gitignore",
    `# dependencies
/node_modules
/.pnp
.pnp.*

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem
.env*.local
next-env.d.ts
*.tsbuildinfo
`
  );

  // app/globals.css
  add(
    "app/globals.css",
    `@import "tailwindcss";

body {
  overflow-x: hidden;
}
`
  );

  // app/layout.tsx
  add(
    "app/layout.tsx",
    `import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="${template.fonts.googleFontsUrl}" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
`
  );

  // One route per page
  for (const page of mainPages(data)) {
    const folder = page.path.slice(1);
    add(folder ? `app/${folder}/page.tsx` : "app/page.tsx", pageSource(page.path, folder ? 1 : 0));
  }

  // One route per service, project, property or product
  if (hasDetails(data) && data.offerings.length > 0) {
    const list = pathOf(data, "offerings");
    add(
      `app${list}/[slug]/page.tsx`,
      `import type { Metadata } from "next";
import Template from "../../../components/Template";
import { itemSlug } from "../../../components/site/pages";
import { StructuredData, pageMetadata } from "../../../components/site/seo";
import { siteData } from "../../../data/siteData";

interface Props {
  params: Promise<{ slug: string }>;
}

// Addresses that aren't in the list below show the "not found" page.
export const dynamicParams = false;

export function generateStaticParams() {
  return siteData.offerings.map((item) => ({ slug: itemSlug(siteData, item) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(siteData, \`${list}/\${(await params).slug}\`);
}

export default async function Page({ params }: Props) {
  const path = \`${list}/\${(await params).slug}\`;
  return (
    <>
      <StructuredData data={siteData} path={path} />
      <Template data={siteData} path={path} />
    </>
  );
}
`
    );
  }

  // Search engines
  add(
    "app/sitemap.ts",
    `import type { MetadataRoute } from "next";
import { allPages } from "../components/site/pages";
import { siteUrl } from "../components/site/seo";
import { siteData } from "../data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const root = siteUrl(siteData);
  return allPages(siteData).map((page) => ({ url: \`\${root}\${page.path}\` }));
}
`
  );
  add(
    "app/robots.ts",
    `import type { MetadataRoute } from "next";
import { siteUrl } from "../components/site/seo";
import { siteData } from "../data/siteData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: \`\${siteUrl(siteData)}/sitemap.xml\`,
  };
}
`
  );
  add(
    "app/not-found.tsx",
    `import type { Metadata } from "next";
import Template from "../components/Template";
import { siteData } from "../data/siteData";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <Template data={siteData} path="/404" />;
}
`
  );
  add(
    ".env.example",
    `# Address of your live site. Used for canonical links, the sitemap and link previews.
NEXT_PUBLIC_SITE_URL=https://www.example.com
`
  );

  // Browser tab icon: the first letter of the logo on the accent color
  const icon = solid(data.accentColor);
  const letter = (data.logoText.match(/[\p{L}\p{N}]/u)?.[0] ?? "•").toUpperCase();
  add(
    "app/icon.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${icon.backgroundColor}"/><text x="32" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="${icon.color}">${letter}</text></svg>
`
  );

  // data/types.ts
  add("data/types.ts", readSource("lib", "templates", "types.ts"));

  // data/siteData.ts
  add(
    "data/siteData.ts",
    `import { BusinessData } from "./types";

export const siteData: BusinessData = ${JSON.stringify(data, null, 2)};
`
  );

  // components/Template.tsx
  add(
    "components/Template.tsx",
    rewriteImports(readSource("components", "templates", relativeInsideTemplates), "../data/types")
  );
  add(
    "components/shared.tsx",
    rewriteImports(readSource("components", "templates", "shared.tsx"), "../data/types")
  );
  // The layouts every page is put together from
  for (const file of fs.readdirSync(siteDir)) {
    add(
      `components/site/${file}`,
      rewriteImports(readSource("components", "templates", "site", file), "../../data/types")
    );
  }

  // The license covers the template code, so it names Leafront's author, not
  // the business the site is for.
  add(
    "LICENSE",
    readSource("LICENSE")
  );

  // README.md
  add(
    "README.md",
    `# ${data.businessName}

Made with [Leafront](${GITHUB_URL}) using the **${template.name}** template.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

${allPages(data).map((page) => `- \`${page.path}\` ${page.label}`).join("\n")}

## Change it

- **Text, prices, photos and colors:** \`data/siteData.ts\`. Add an item to \`offerings\` and it appears everywhere it belongs.
- **Home page and choice of layouts:** \`components/Template.tsx\`. The \`layout\` list picks the menu, footer and inner pages. Swap in any other from \`components/site\`, for example \`HeaderBar\` for \`HeaderSplit\`.
- **Page names and addresses:** \`components/site/pages.ts\`. Rename the matching folder in \`app\` too.
- **Fonts:** \`app/layout.tsx\`

The contact form opens the visitor's email app, so it needs no server. To receive messages another way, change \`components/site/contact.tsx\`.

## Search engines

Every page has its own title, description, canonical link, link preview and structured data (schema.org). The sitemap is at \`/sitemap.xml\` and the rules for crawlers at \`/robots.txt\`.

Before you go live:

1. Set your address: \`siteUrl\` in \`data/siteData.ts\`, or the \`NEXT_PUBLIC_SITE_URL\` variable. On Vercel it is found automatically.
2. Replace the sample reviews, figures and photos with your own.
3. Add the site to [Google Search Console](https://search.google.com/search-console) and submit the sitemap.

Titles and descriptions are written from your content. To write your own, use \`seoTitle\` and \`seoDescription\` for the home page and \`pageSeo\` for the others.

## Deploy

Deploy for free on [Vercel](https://vercel.com) by pushing this repository to GitHub and importing it.

## License

The template code comes from [Leafront](${GITHUB_URL}) and is free to use, change and sell under the MIT License. Keep the \`LICENSE\` file if you share the code. You don't need to credit Leafront on your website.

Your own text, photos, logo and branding stay yours and are not covered by that license.
`
  );

  const buffer = new Uint8Array(zip.toBuffer());

  return {
    buffer,
    filename: `${slug}-${template.id}-nextjs.zip`,
  };
}
