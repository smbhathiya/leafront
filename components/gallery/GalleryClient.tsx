"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  Download,
  Dumbbell,
  ExternalLink,
  Github,
  GraduationCap,
  HeartPulse,
  Search,
  ShoppingBag,
  Sparkles,
  SunMoon,
  UtensilsCrossed,
} from "lucide-react";
import Logo from "../Logo";
import { DEVELOPER_URL, GITHUB_URL } from "../../lib/site";
import { BUSINESS_CATEGORIES } from "../../lib/templates/categories";
import { CATEGORY_DEFAULTS } from "../../lib/templates/defaults";
import { TEMPLATES, getTemplateById } from "../../lib/templates/registry";
import { BusinessCategoryId, TemplateMeta } from "../../lib/templates/types";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  UtensilsCrossed,
  Sparkles,
  Building2,
  HeartPulse,
  Dumbbell,
  ShoppingBag,
  Briefcase,
  GraduationCap,
  Compass,
};

const SPOTLIGHT_IDS = [
  "restaurant-noir-tasting",
  "agency-swiss-brutalist",
  "healthcare-serene-clinical",
  "realestate-arch-monograph",
];

const STEPS = [
  {
    title: "Choose a design",
    text: "Open any template as a full website and click around before you decide.",
  },
  {
    title: "Put in your details",
    text: "Change the name, colors, photos, services, prices and contact info. The page updates as you type.",
  },
  {
    title: "Download your site",
    text: "You get a complete Next.js project. Run it, change the code, and host it wherever you like.",
  },
];

function Screenshot({
  template,
  priority = false,
  className = "",
}: {
  template: TemplateMeta;
  priority?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
    <img
      src={`/templates/${template.id}.webp`}
      alt={`${template.name} template home page`}
      width={960}
      height={645}
      loading={priority ? "eager" : "lazy"}
      className={`block aspect-[960/645] w-full object-cover object-top ${className}`}
      style={{ backgroundColor: template.palette[0] }}
    />
  );
}

function TemplateCard({
  template,
  downloading,
  onDownload,
}: {
  template: TemplateMeta;
  downloading: boolean;
  onDownload: () => void;
}) {
  const category = BUSINESS_CATEGORIES.find((c) => c.id === template.category);
  return (
    <article className="flex flex-col">
      <a
        href={`/preview/${template.id}`}
        target="_blank"
        rel="noreferrer"
        className="group block overflow-hidden rounded-xl ring-1 ring-white/12 transition hover:ring-white/40"
        aria-label={`Preview ${template.name}`}
      >
        <Screenshot
          template={template}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </a>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg font-bold text-white">{template.name}</h3>
        <span className="shrink-0 text-sm text-zinc-400">{category?.shortName}</span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{template.description}</p>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-300">
        <SunMoon className="h-4 w-4" />
        {template.isDark ? "Light and dark mode" : "Light mode"}
      </p>

      <div className="mt-auto flex items-center gap-2 pt-4">
        <a
          href={`/preview/${template.id}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-white/[0.07] px-4 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          Preview
          <ExternalLink className="h-4 w-4" />
        </a>
        <Link
          href={`/studio/${template.id}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          Customize
        </Link>
        <button
          type="button"
          onClick={onDownload}
          disabled={downloading}
          aria-label={`Download ${template.name}`}
          title="Download as is"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white transition hover:bg-white/15 disabled:opacity-50"
        >
          <Download className={`h-4 w-4 ${downloading ? "animate-pulse" : ""}`} />
        </button>
      </div>
    </article>
  );
}

export default function GalleryClient() {
  const [category, setCategory] = useState<BusinessCategoryId | "all">("all");
  const [darkOnly, setDarkOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [spotlightId, setSpotlightId] = useState(SPOTLIGHT_IDS[0]);

  const spotlight = getTemplateById(spotlightId) ?? TEMPLATES[0];
  const activeCategory = BUSINESS_CATEGORIES.find((c) => c.id === category);

  const results = useMemo(() => {
    const query = search.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (darkOnly && !t.isDark) return false;
      if (!query) return true;
      const categoryName = BUSINESS_CATEGORIES.find((c) => c.id === t.category)?.name ?? "";
      return [t.name, t.tagline, t.description, t.aesthetic, categoryName, ...t.tags]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [category, darkOnly, search]);

  function clearFilters() {
    setCategory("all");
    setDarkOnly(false);
    setSearch("");
  }

  async function download(template: TemplateMeta) {
    setDownloadingId(template.id);
    setError(null);
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: template.id,
          data: {
            ...CATEGORY_DEFAULTS[template.category],
            accentColor: template.defaultAccent,
          },
        }),
      });
      if (!res.ok) throw new Error("Export failed");
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `${template.id}-nextjs.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setError(`${template.name} couldn't be downloaded. Check your connection and try again.`);
    } finally {
      setDownloadingId(null);
    }
  }

  const chip = (active: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-4 text-sm font-medium transition ${
      active ? "bg-white text-zinc-950" : "bg-white/[0.06] text-zinc-300 hover:bg-white/12 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#0B0C10] text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0C10]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-h-11 items-center gap-2.5">
            <Logo />
            <span className="font-display text-base font-extrabold text-white">Leafront</span>
          </Link>

          <nav className="flex items-center gap-1 text-sm font-medium text-zinc-300">
            <a
              href="#templates"
              className="hidden min-h-11 items-center px-3 hover:text-white sm:inline-flex"
            >
              Templates
            </a>
            <a
              href="#how-it-works"
              className="hidden min-h-11 items-center px-3 hover:text-white sm:inline-flex"
            >
              How it works
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 px-3 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* What it is */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pt-20 lg:pb-28">
          <div className="lg:col-span-5">
            <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-5xl">
              A website for your business, ready to make your own.
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-zinc-300">
              Leafront is a free collection of business website templates. Pick a design, fill in
              your own details in the browser, and download the finished site as code you keep.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#templates"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 text-base font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                Browse templates
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center rounded-lg px-4 text-base font-semibold text-white underline-offset-4 hover:underline"
              >
                How it works
              </a>
            </div>
            <p className="mt-6 text-sm text-zinc-400">Free for personal and business use. No sign-up.</p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <a
              href={`/preview/${spotlight.id}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`Preview ${spotlight.name}`}
              className="block overflow-hidden rounded-xl ring-1 ring-white/15 transition hover:ring-white/40"
            >
              <Screenshot key={spotlight.id} template={spotlight} priority />
            </a>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto" role="group" aria-label="Example templates">
              {SPOTLIGHT_IDS.map((id) => {
                const t = getTemplateById(id);
                if (!t) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === spotlight.id}
                    onClick={() => setSpotlightId(id)}
                    className={chip(id === spotlight.id)}
                  >
                    {t.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Templates */}
        <section id="templates" className="scroll-mt-16 border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
                  Find a design that fits
                </h2>
                <p className="mt-2 max-w-[60ch] text-base text-zinc-400">
                  {activeCategory
                    ? activeCategory.description
                    : "Each one has its own layout, type and colors, and new designs are added over time."}
                </p>
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1 md:w-64 md:flex-none">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="search"
                    aria-label="Search templates"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search templates"
                    className="h-11 w-full rounded-lg bg-white/[0.06] pr-3 pl-10 text-base text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-green-400 md:text-sm"
                  />
                </div>
                <button
                  type="button"
                  aria-pressed={darkOnly}
                  onClick={() => setDarkOnly((v) => !v)}
                  className={chip(darkOnly)}
                >
                  <SunMoon className="h-4 w-4" />
                  Has dark mode
                </button>
              </div>
            </div>

            <div
              className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
              role="group"
              aria-label="Business type"
            >
              <button
                type="button"
                aria-pressed={category === "all"}
                onClick={() => setCategory("all")}
                className={chip(category === "all")}
              >
                All
              </button>
              {BUSINESS_CATEGORIES.map((c) => {
                const Icon = CATEGORY_ICONS[c.iconName] ?? Sparkles;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={category === c.id}
                    onClick={() => setCategory(c.id)}
                    className={chip(category === c.id)}
                  >
                    <Icon className="h-4 w-4" />
                    {c.shortName}
                  </button>
                );
              })}
            </div>

            {results.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {results.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    downloading={downloadingId === template.id}
                    onDownload={() => download(template)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-xl bg-white/[0.04] px-6 py-16 text-center">
                <p className="text-base text-zinc-300">No templates match those filters.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200"
                >
                  Show all templates
                </button>
              </div>
            )}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-16 border-t border-white/10 bg-[#111218]">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance text-white">
                From template to your own site
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Everything you type is saved in one file,{" "}
                <code className="font-mono text-sm text-zinc-200">data/siteData.ts</code>, so the
                site stays easy to update later.
              </p>
            </div>
            <ol className="lg:col-span-8">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-white/12 py-7 first:border-t-0 first:pt-0"
                >
                  <span className="font-display text-2xl font-extrabold text-green-400">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-1.5 max-w-[60ch] text-base leading-relaxed text-zinc-400">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>Leafront. Free business website templates.</span>
          <div className="flex items-center gap-6">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center hover:text-white"
            >
              GitHub
            </a>
            <span className="inline-flex min-h-11 items-center gap-1.5">
              Developed by
              <a
                href={DEVELOPER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-medium text-white underline-offset-4 hover:underline"
              >
                bhathiya.dev
              </a>
            </span>
          </div>
        </div>
      </footer>

      {error && (
        <div
          role="alert"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center justify-between gap-4 rounded-lg bg-white px-4 py-3 text-sm font-medium text-zinc-950 shadow-lg"
        >
          {error}
          <button type="button" onClick={() => setError(null)} className="min-h-11 px-2 font-semibold underline">
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
