import fs from "fs";
import path from "path";
import { SimpleZip } from "./simpleZip";
import { GITHUB_URL } from "../site";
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
    )
    .replace(/from\s+["']\.\.\/shared["']/g, 'from "./shared"');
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
  const rawShared = fs.readFileSync(
    path.join(/*turbopackIgnore: true*/ process.cwd(), "components", "templates", "shared.tsx"),
    "utf8"
  );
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
  add("components/shared.tsx", rewriteComponentImports(rawShared));

  // The license covers the template code, so it names Leafront's author, not
  // the business the site is for.
  add(
    "LICENSE",
    fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), "LICENSE"), "utf8")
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

## Easy Customization

All business copy, services/offerings, pricing tiers, testimonials, FAQs, contact details, and accent colors live in a single clean file:

- **Business Content**: \`data/siteData.ts\`
- **Page Design & Layout**: \`components/Template.tsx\`
- **Story, Reviews, FAQ, Contact & Light/Dark Mode**: \`components/shared.tsx\`
- **SEO & Fonts**: \`app/layout.tsx\`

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
