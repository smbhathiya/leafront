import fs from "fs";
import path from "path";
import { SimpleZip } from "./simpleZip";
import { BusinessData, TemplateMeta } from "../templates/types";

function slugify(value: string): string {
  const s = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "business-website";
}

function rewriteComponentImports(source: string): string {
  return source
    .replace(
      /from\s+["'](?:\.\.\/)+lib\/templates\/types["']/g,
      'from "../data/types"'
    )
    .replace(
      /from\s+["']@\/lib\/templates\/types["']/g,
      'from "../data/types"'
    );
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

  const typesAbsPath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    "lib",
    "templates",
    "types.ts"
  );
  const rawComponent = fs.readFileSync(componentAbsPath, "utf8");
  const rawTypes = fs.readFileSync(typesAbsPath, "utf8");
  const cleanComponent = rewriteComponentImports(rawComponent);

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

html {
  scroll-behavior: smooth;
}

body {
  overflow-x: hidden;
}
`
  );

  // app/layout.tsx
  const safeTitle = JSON.stringify(data.seoTitle || data.businessName);
  const safeDesc = JSON.stringify(data.seoDescription || data.tagline);

  add(
    "app/layout.tsx",
    `import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: ${safeTitle},
  description: ${safeDesc},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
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

  // app/page.tsx
  add(
    "app/page.tsx",
    `import Template from "../components/Template";
import { siteData } from "../data/siteData";

export default function HomePage() {
  return <Template data={siteData} />;
}
`
  );

  // data/types.ts
  add("data/types.ts", rawTypes);

  // data/siteData.ts
  add(
    "data/siteData.ts",
    `import { BusinessData } from "./types";

export const siteData: BusinessData = ${JSON.stringify(data, null, 2)};
`
  );

  // components/Template.tsx
  add("components/Template.tsx", cleanComponent);

  // LICENSE (MIT)
  add(
    "LICENSE",
    `MIT License

Copyright (c) ${new Date().getFullYear()} ${data.businessName} (Template generated via LaunchCraft — MIT Open Source)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`
  );

  // README.md
  add(
    "README.md",
    `# ${data.businessName}

Generated with **LaunchCraft** (MIT Open-Source Business Website Templates) using the **${template.name}** template.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Easy Customization

All business copy, services/offerings, pricing tiers, testimonials, FAQs, contact details, and accent colors live in a single clean file:

- **Business Content**: \`data/siteData.ts\`
- **Page Design & Layout**: \`components/Template.tsx\`
- **SEO & Fonts**: \`app/layout.tsx\`

## Deploy

Deploy for free on [Vercel](https://vercel.com) by pushing this repository to GitHub and importing it.

## License

MIT License — 100% free for personal and commercial use.
`
  );

  const buffer = new Uint8Array(zip.toBuffer());

  return {
    buffer,
    filename: `${slug}-${template.id}-nextjs.zip`,
  };
}
