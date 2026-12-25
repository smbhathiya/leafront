"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Code2,
  Compass,
  Cpu,
  Download,
  Dumbbell,
  Github,
  GraduationCap,
  HeartPulse,
  Layers,
  Moon,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { BUSINESS_CATEGORIES } from "../../lib/templates/categories";
import { TEMPLATES } from "../../lib/templates/registry";
import { CATEGORY_DEFAULTS } from "../../lib/templates/defaults";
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

function TemplateCardPreview({ template }: { template: TemplateMeta }) {
  const defaults = CATEGORY_DEFAULTS[template.category];
  const [bg, surface, accent, text] = template.palette;

  return (
    <div
      className="relative h-52 w-full overflow-hidden border-b border-white/10 transition-transform duration-500 group-hover:scale-[1.02]"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle hero backdrop image with rich overlay */}
      <img
        src={defaults.heroImage}
        alt={template.name}
        className="absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{
          background: template.isDark
            ? `linear-gradient(135deg, ${bg}ee 15%, ${bg}aa 55%, ${accent}33 100%)`
            : `linear-gradient(135deg, ${bg}f2 25%, ${bg}cc 65%, ${accent}25 100%)`,
        }}
      />

      {/* Miniature realistic browser composition */}
      <div className="relative z-10 flex h-full flex-col justify-between p-4">
        {/* Mini Navbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <span
              className="text-[10px] font-bold tracking-widest uppercase"
              style={{ color: template.isDark ? "#ffffff" : "#111111" }}
            >
              {defaults.logoText}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="rounded-full px-2 py-0.5 text-[9px] font-medium backdrop-blur-md"
              style={{
                backgroundColor: template.isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                color: template.isDark ? "#e4e4e7" : "#27272a",
              }}
            >
              {template.aesthetic}
            </span>
          </div>
        </div>

        {/* Mini Hero Headline */}
        <div className="my-auto max-w-[90%] space-y-1.5">
          <div
            className="inline-block rounded-full px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `${accent}25`,
              color: template.isDark ? accent : text,
              border: `1px solid ${accent}45`,
            }}
          >
            {template.fonts.display}
          </div>
          <h4
            className="line-clamp-2 text-lg leading-tight font-bold tracking-tight"
            style={{ color: template.isDark ? "#ffffff" : "#111111" }}
          >
            {defaults.heroHeadline}
          </h4>
        </div>

        {/* Mini Bottom Bento / Feature Strip */}
        <div className="grid grid-cols-3 gap-1.5">
          {defaults.stats.slice(0, 3).map((stat, idx) => (
            <div
              key={idx}
              className="rounded-md px-2 py-1.5 backdrop-blur-md"
              style={{
                backgroundColor: template.isDark ? `${surface}cc` : `${surface}e6`,
                border: template.isDark
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.08)",
              }}
            >
              <div
                className="text-[10px] font-bold"
                style={{ color: template.isDark ? "#ffffff" : "#111111" }}
              >
                {stat.value}
              </div>
              <div
                className="truncate text-[8px]"
                style={{ color: template.isDark ? "#a1a1aa" : "#52525b" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategoryId | "all">("all");
  const [themeFilter, setThemeFilter] = useState<"all" | "dark" | "light">("all");
  const [search, setSearch] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredTemplates = useMemo(() => {
    return TEMPLATES.filter((t) => {
      if (selectedCategory !== "all" && t.category !== selectedCategory) return false;
      if (themeFilter === "dark" && !t.isDark) return false;
      if (themeFilter === "light" && t.isDark) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.aesthetic.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          t.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, themeFilter, search]);

  async function handleQuickZip(template: TemplateMeta) {
    try {
      setDownloadingId(template.id);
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
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${template.id}-nextjs.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Could not generate ZIP file. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#06070A] text-zinc-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#06070A]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-zinc-950 shadow-lg shadow-violet-500/20">
              <Layers className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">
                LaunchCraft
              </span>
              <span className="ml-2 hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:inline-block">
                MIT Open Source
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#templates" className="transition hover:text-white">
              Templates (30)
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              How It Works
            </a>
            <a href="#open-source" className="transition hover:text-white">
              MIT License
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <Link
              href="/studio/saas-obsidian-kinetic"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Open Studio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] studio-grid-bg">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/20 via-cyan-500/15 to-fuchsia-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8 lg:pt-28 lg:pb-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              100% Free Forever · MIT License · 10 Business Types · 30 Unique Templates
            </div>

            <h1 className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-[64px] lg:leading-[1.06]">
              Modern business websites.
              <br />
              Customize &amp; export Next.js.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Zero cookie-cutter layouts. Pick from 30 distinctive, handcrafted templates across 10
              industries, enter your business details with instant live preview, and download a
              complete standalone Next.js + Tailwind CSS project as a{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-zinc-200">.zip</code>.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#templates"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 transition hover:bg-zinc-200"
              >
                Explore 30 Templates
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/studio/saas-obsidian-kinetic"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Palette className="h-4 w-4 text-violet-400" />
                Launch Live Studio
              </Link>
            </div>

            {/* Key Metric Strip */}
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
              {[
                { val: "10", label: "Business Categories" },
                { val: "30", label: "Unique Modern Designs" },
                { val: "1-Click", label: "Next.js 16 ZIP Export" },
                { val: "MIT", label: "Free Commercial Use" },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-2xl font-bold text-white">{m.val}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Template Explorer */}
      <section id="templates" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Search + Theme Controls */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
              Template Catalog
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Choose your industry &amp; visual direction
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates, styles..."
                className="w-full rounded-lg border border-white/10 bg-zinc-900/80 py-2 pr-3 pl-9 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-violet-500/60"
              />
            </div>

            <div className="flex items-center rounded-lg border border-white/10 bg-zinc-900/80 p-1 text-xs">
              {(["all", "dark", "light"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setThemeFilter(mode)}
                  className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-medium capitalize transition ${
                    themeFilter === mode
                      ? "bg-white text-zinc-950"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {mode === "dark" && <Moon className="h-3 w-3" />}
                  {mode === "light" && <Sun className="h-3 w-3" />}
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 10 Business Category Pills */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === "all"
                ? "border-white bg-white text-zinc-950"
                : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            All Industries ({TEMPLATES.length})
          </button>

          {BUSINESS_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.iconName] || Sparkles;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? "border-violet-400 bg-violet-500/20 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-zinc-500">
          <span>
            Showing <strong className="text-zinc-200">{filteredTemplates.length}</strong> of{" "}
            {TEMPLATES.length} templates
          </span>
          {selectedCategory !== "all" && (
            <button
              onClick={() => {
                setSelectedCategory("all");
                setThemeFilter("all");
                setSearch("");
              }}
              className="text-violet-400 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Template Grid */}
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => {
            const cat = BUSINESS_CATEGORIES.find((c) => c.id === template.category);
            return (
              <div
                key={template.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/80 transition duration-300 hover:border-white/25 hover:shadow-2xl hover:shadow-violet-500/10"
              >
                <Link href={`/studio/${template.id}`} className="block overflow-hidden">
                  <TemplateCardPreview template={template} />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-violet-400">
                        {cat?.name}
                      </span>
                      <div className="flex items-center gap-1">
                        {template.palette.map((hex, i) => (
                          <span
                            key={i}
                            className="h-3 w-3 rounded-full border border-white/20"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-1.5 text-lg font-bold text-white">
                      {template.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {template.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {template.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                    <Link
                      href={`/studio/${template.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                    >
                      Customize Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      onClick={() => handleQuickZip(template)}
                      disabled={downloadingId === template.id}
                      title="Download default Next.js project ZIP"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08] disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {downloadingId === template.id ? "..." : "ZIP"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-zinc-900/40 p-12 text-center">
            <p className="text-sm text-zinc-400">No templates matched your current filter.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setThemeFilter("all");
                setSearch("");
              }}
              className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950"
            >
              Show All 30 Templates
            </button>
          </div>
        )}
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-white/[0.07] bg-zinc-950/60 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              Zero-Friction Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              From idea to production Next.js repo in 2 minutes.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: Layers,
                title: "Select Business & Design",
                desc: "Browse 10 industries with 3 distinct design languages each—from dark Bento SaaS to Michelin editorial dining and Swiss brutalist agencies.",
              },
              {
                step: "02",
                icon: Zap,
                title: "Enter Your Business Data Live",
                desc: "Edit brand name, accent color, hero copy, menu/services, pricing tiers, testimonials, and contact details while watching the preview update in real time.",
              },
              {
                step: "03",
                icon: Code2,
                title: "Download Standalone Next.js ZIP",
                desc: "Export a clean Next.js 16 + TypeScript + Tailwind CSS v4 project with all your data in data/siteData.ts. Unzip, run npm install && npm run dev, and deploy anywhere.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-[#0A0B10] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-zinc-600">{item.step}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Source MIT License Banner */}
      <section id="open-source" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/40 via-zinc-950 to-cyan-950/30 p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                MIT Licensed · Open Source Forever
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built for everyone. Free to use, modify, and ship commercially.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Every template and exported Next.js project is released under the permissive MIT
                License. No watermarks, no subscriptions, no paywalls, and no attribution required.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {[
                "100% Free Commercial Use",
                "Clean TypeScript & Tailwind v4",
                "Zero Lock-In or Telemetry",
                "Deploy to Vercel / Netlify / Self-Host",
                "Modify & Resell Client Sites",
                "Single-File Data Config",
              ].map((perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/30 px-3.5 py-3 text-xs font-medium text-zinc-200"
                >
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-violet-400" />
            <span className="font-semibold text-zinc-300">LaunchCraft</span>
            <span>· Open-Source Business Website Templates (MIT License)</span>
          </div>
          <div>Free forever for personal &amp; commercial Next.js projects.</div>
        </div>
      </footer>
    </div>
  );
}
