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
  Copy,
  Cpu,
  Download,
  Dumbbell,
  Eye,
  FileCode2,
  FolderOpen,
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
  Terminal,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { GITHUB_URL } from "../../lib/site";
import { BUSINESS_CATEGORIES } from "../../lib/templates/categories";
import { TEMPLATES, getTemplateById } from "../../lib/templates/registry";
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

const HERO_SPOTLIGHT_IDS = [
  "saas-obsidian-kinetic",
  "restaurant-noir-tasting",
  "agency-swiss-brutalist",
  "realestate-marble-bronze",
];

type PreviewVariant = "bento" | "terminal" | "editorial" | "brutalist" | "organic";

function getPreviewVariant(t: TemplateMeta): PreviewVariant {
  if (
    t.id.includes("terminal") ||
    t.id.includes("cryo") ||
    t.id.includes("hardware") ||
    t.id.includes("ledger")
  ) {
    return "terminal";
  }
  if (
    t.id.includes("brutalist") ||
    t.id.includes("iron") ||
    t.id.includes("izakaya") ||
    t.id.includes("summit")
  ) {
    return "brutalist";
  }
  if (
    t.id.includes("noir") ||
    t.id.includes("ivory") ||
    t.id.includes("gallery") ||
    t.id.includes("marble") ||
    t.id.includes("lumiere") ||
    t.id.includes("atelier") ||
    t.id.includes("sovereign") ||
    t.id.includes("monolith") ||
    t.id.includes("sanctuary")
  ) {
    return "editorial";
  }
  if (
    t.id.includes("matcha") ||
    t.id.includes("serene") ||
    t.id.includes("solstice") ||
    t.id.includes("botanical") ||
    t.id.includes("mentor")
  ) {
    return "organic";
  }
  return "bento";
}

function TemplateCardPreview({ template }: { template: TemplateMeta }) {
  const defaults = CATEGORY_DEFAULTS[template.category];
  const [bg, surface, accent, secondary] = template.palette;
  const variant = getPreviewVariant(template);
  const fg = template.isDark ? "#ffffff" : "#111111";
  const muted = template.isDark ? "rgba(255,255,255,0.6)" : "rgba(17,17,17,0.58)";

  return (
    <div
      className="relative h-56 w-full overflow-hidden border-b border-white/[0.08]"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle hero backdrop */}
      <img
        src={defaults.heroImage}
        alt={template.name}
        className="absolute inset-0 h-full w-full object-cover opacity-25 transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Variant-specific atmospheric backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "bento"
              ? `radial-gradient(circle at 80% 10%, ${accent}40, transparent 55%), linear-gradient(180deg, ${bg}cc 0%, ${bg}f5 100%)`
              : variant === "brutalist"
              ? `linear-gradient(135deg, ${bg}ee 35%, ${bg}c8 100%)`
              : `linear-gradient(135deg, ${bg}f0 20%, ${bg}bf 65%, ${accent}22 100%)`,
        }}
      />

      {/* Top mini browser chrome dots */}
      <div className="relative z-10 flex items-center justify-between border-b border-current/10 px-3.5 py-2" style={{ color: fg }}>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full opacity-40" style={{ backgroundColor: fg }} />
          <span className="h-1.5 w-1.5 rounded-full opacity-40" style={{ backgroundColor: fg }} />
          <span className="h-1.5 w-1.5 rounded-full opacity-40" style={{ backgroundColor: fg }} />
        </div>
        <span
          className="text-[9px] font-bold tracking-[0.18em] uppercase opacity-80"
          style={{ color: fg }}
        >
          {defaults.logoText}
        </span>
        <span
          className="rounded-full px-1.5 py-0.5 text-[8px] font-semibold"
          style={{
            backgroundColor: template.isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
            color: muted,
          }}
        >
          {template.isDark ? "Dark" : "Light"}
        </span>
      </div>

      {/* Distinct Miniature Layout per Aesthetic */}
      <div className="relative z-10 flex h-[calc(100%-30px)] flex-col justify-between p-4">
        {variant === "terminal" && (
          <>
            <div className="grid grid-cols-12 items-center gap-2.5">
              <div className="col-span-7 space-y-1.5">
                <div className="font-mono text-[8px] uppercase" style={{ color: accent }}>
                  ● LIVE TELEMETRY
                </div>
                <div
                  className="line-clamp-2 text-sm leading-snug font-bold"
                  style={{ color: fg }}
                >
                  {defaults.heroHeadline}
                </div>
              </div>
              <div
                className="col-span-5 rounded-md border p-2 font-mono text-[7px] leading-relaxed"
                style={{
                  borderColor: `${accent}44`,
                  backgroundColor: template.isDark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.85)",
                  color: muted,
                }}
              >
                <div style={{ color: accent }}>$ deploy --edge</div>
                <div>status: 200 OK</div>
                <div>p99: 38ms</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 font-mono">
              {defaults.stats.slice(0, 3).map((s, i) => (
                <div
                  key={i}
                  className="border px-2 py-1"
                  style={{
                    borderColor: template.isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)",
                    backgroundColor: `${surface}cc`,
                  }}
                >
                  <div className="text-[9px] font-bold" style={{ color: accent }}>
                    {s.value}
                  </div>
                  <div className="truncate text-[7px]" style={{ color: muted }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {variant === "brutalist" && (
          <>
            <div className="space-y-1.5">
              <span
                className="inline-block border px-1.5 py-0.5 text-[8px] font-extrabold uppercase"
                style={{
                  backgroundColor: accent,
                  color: "#111111",
                  borderColor: "#111111",
                }}
              >
                {template.aesthetic}
              </span>
              <div
                className="line-clamp-2 text-base leading-[1.02] font-black tracking-tight uppercase"
                style={{ color: fg }}
              >
                {defaults.heroHeadline}
              </div>
            </div>
            <div
              className="grid grid-cols-3 border"
              style={{ borderColor: template.isDark ? "rgba(255,255,255,0.22)" : "#111111" }}
            >
              {defaults.stats.slice(0, 3).map((s, i) => (
                <div
                  key={i}
                  className="px-2 py-1.5"
                  style={{
                    borderRight:
                      i < 2
                        ? `1px solid ${template.isDark ? "rgba(255,255,255,0.22)" : "#111111"}`
                        : undefined,
                    backgroundColor: i === 0 ? accent : "transparent",
                    color: i === 0 ? "#111111" : fg,
                  }}
                >
                  <div className="text-[10px] font-black">{s.value}</div>
                  <div className="truncate text-[7px] uppercase opacity-75">{s.label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {variant === "editorial" && (
          <>
            <div className="grid grid-cols-12 items-center gap-3">
              <div className="col-span-7 space-y-1.5">
                <div
                  className="text-[8px] tracking-[0.2em] uppercase"
                  style={{ color: accent }}
                >
                  {template.fonts.display}
                </div>
                <div
                  className="line-clamp-2 text-base leading-tight font-medium italic"
                  style={{ color: fg, fontFamily: "Georgia, serif" }}
                >
                  {defaults.heroHeadline}
                </div>
              </div>
              <div
                className="col-span-5 overflow-hidden border p-1"
                style={{ borderColor: `${accent}55` }}
              >
                <img
                  src={defaults.secondaryImage || defaults.heroImage}
                  alt={template.name}
                  className="h-16 w-full object-cover"
                />
              </div>
            </div>
            <div
              className="flex items-center justify-between border-t pt-2 text-[9px]"
              style={{ borderColor: `${fg}1f`, color: muted }}
            >
              <span className="truncate">{defaults.offerings[0]?.title}</span>
              <span className="font-semibold" style={{ color: accent }}>
                {defaults.offerings[0]?.price || defaults.stats[0]?.value}
              </span>
            </div>
          </>
        )}

        {variant === "organic" && (
          <>
            <div className="grid grid-cols-12 items-center gap-3">
              <div className="col-span-7 space-y-1.5">
                <span
                  className="inline-block rounded-full px-2 py-0.5 text-[8px] font-semibold"
                  style={{ backgroundColor: `${accent}20`, color: accent }}
                >
                  {template.aesthetic}
                </span>
                <div
                  className="line-clamp-2 text-sm leading-snug font-semibold"
                  style={{ color: fg }}
                >
                  {defaults.heroHeadline}
                </div>
              </div>
              <div className="col-span-5 overflow-hidden rounded-t-full rounded-b-xl border-2 border-white/60 shadow-sm">
                <img
                  src={defaults.heroImage}
                  alt={template.name}
                  className="h-20 w-full object-cover"
                />
              </div>
            </div>
            <div className="flex gap-1.5">
              {defaults.offerings.slice(0, 2).map((o) => (
                <div
                  key={o.id}
                  className="flex-1 truncate rounded-full px-2.5 py-1 text-[8px] font-medium"
                  style={{
                    backgroundColor: `${surface}dd`,
                    color: fg,
                    border: `1px solid ${fg}14`,
                  }}
                >
                  {o.title}
                </div>
              ))}
            </div>
          </>
        )}

        {variant === "bento" && (
          <>
            <div className="space-y-1.5">
              <div
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-semibold"
                style={{
                  backgroundColor: `${accent}25`,
                  color: template.isDark ? secondary : accent,
                  border: `1px solid ${accent}44`,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
                {template.aesthetic}
              </div>
              <div
                className="line-clamp-2 text-sm leading-snug font-bold tracking-tight"
                style={{ color: fg }}
              >
                {defaults.heroHeadline}
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              <div
                className="col-span-4 rounded-lg p-2 backdrop-blur-md"
                style={{
                  backgroundColor: `${surface}cc`,
                  border: `1px solid ${fg}15`,
                }}
              >
                <div className="text-[9px] font-bold" style={{ color: fg }}>
                  {defaults.offerings[0]?.title}
                </div>
                <div className="truncate text-[7px]" style={{ color: muted }}>
                  {defaults.offerings[0]?.subtitle}
                </div>
              </div>
              <div
                className="col-span-2 flex flex-col justify-center rounded-lg p-2 text-center"
                style={{
                  backgroundColor: `${accent}22`,
                  border: `1px solid ${accent}44`,
                }}
              >
                <div className="text-[10px] font-extrabold" style={{ color: accent }}>
                  {defaults.stats[0]?.value}
                </div>
                <div className="truncate text-[7px]" style={{ color: muted }}>
                  {defaults.stats[0]?.label}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Subtle Hover Action Curtain */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 shadow-xl">
          <Eye className="h-3.5 w-3.5" />
          Open Live Studio
        </span>
      </div>
    </div>
  );
}

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategoryId | "all">("all");
  const [themeFilter, setThemeFilter] = useState<"all" | "dark" | "light">("all");
  const [search, setSearch] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [spotlightId, setSpotlightId] = useState<string>(HERO_SPOTLIGHT_IDS[0]);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const spotlightTemplate = getTemplateById(spotlightId) || TEMPLATES[0];
  const spotlightDefaults = CATEGORY_DEFAULTS[spotlightTemplate.category];
  const activeCategoryMeta =
    selectedCategory === "all"
      ? null
      : BUSINESS_CATEGORIES.find((c) => c.id === selectedCategory);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const t of TEMPLATES) {
      map[t.category] = (map[t.category] || 0) + 1;
    }
    return map;
  }, []);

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

  function handleCopyCmd() {
    navigator.clipboard?.writeText("npm install && npm run dev");
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#050609] text-zinc-100">
      {/* Frosted Glass Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050609]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-zinc-950 shadow-lg shadow-violet-500/25">
              <Layers className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-extrabold tracking-tight text-white">
                LaunchCraft
              </span>
              <span className="hidden rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:inline-block">
                MIT Open Source
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex">
            <a href="#templates" className="transition hover:text-white">
              Catalog <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">30</span>
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              Export Engine
            </a>
            <a href="#open-source" className="transition hover:text-white">
              MIT License
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              Star on GitHub
            </a>
            <Link
              href="/studio/saas-obsidian-kinetic"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 shadow-md shadow-white/10 transition hover:bg-zinc-200"
            >
              Open Studio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section with Interactive Spotlight */}
      <section className="relative overflow-hidden border-b border-white/[0.06] studio-grid-bg">
        {/* Ambient spotlights */}
        <div className="pointer-events-none absolute -top-44 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/20 via-cyan-500/15 to-fuchsia-500/20 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              100% Free Forever · MIT License · 10 Industries · 30 Non-Generic Templates
            </div>

            <h1 className="font-display bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-[66px] lg:leading-[1.04]">
              Crafted business websites.
              <br />
              Edit live. Export Next.js.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Skip generic templates. Pick from 30 distinctive, modern designs across 10 business
              types, customize your brand and content in real time, and download a clean standalone
              Next.js 16 + Tailwind CSS v4 project as a{" "}
              <code className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-sm text-zinc-200">
                .zip
              </code>
              .
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#templates"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-xl shadow-white/10 transition hover:bg-zinc-200"
              >
                Browse All 30 Templates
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
          </div>

          {/* Interactive Hero Spotlight Frame */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
              {HERO_SPOTLIGHT_IDS.map((id) => {
                const t = getTemplateById(id)!;
                const active = t.id === spotlightTemplate.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setSpotlightId(t.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-white/30 bg-white/12 text-white shadow-lg"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-white/30"
                      style={{ backgroundColor: t.defaultAccent }}
                    />
                    {t.name}
                  </button>
                );
              })}
            </div>

            <div className="glass-panel overflow-hidden rounded-3xl p-2 shadow-2xl shadow-black/60">
              <div
                className="relative overflow-hidden rounded-2xl border border-white/10 transition-colors duration-500"
                style={{ backgroundColor: spotlightTemplate.palette[0] }}
              >
                <img
                  src={spotlightDefaults.heroImage}
                  alt={spotlightTemplate.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-25 transition-all duration-700"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: spotlightTemplate.isDark
                      ? `linear-gradient(110deg, ${spotlightTemplate.palette[0]}f2 30%, ${spotlightTemplate.palette[0]}aa 70%, ${spotlightTemplate.defaultAccent}33 100%)`
                      : `linear-gradient(110deg, ${spotlightTemplate.palette[0]}f5 35%, ${spotlightTemplate.palette[0]}cc 75%, ${spotlightTemplate.defaultAccent}25 100%)`,
                  }}
                />

                <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-7 sm:p-10 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase"
                        style={{
                          backgroundColor: `${spotlightTemplate.defaultAccent}28`,
                          color: spotlightTemplate.isDark
                            ? spotlightTemplate.defaultAccent
                            : "#111111",
                        }}
                      >
                        {spotlightTemplate.aesthetic}
                      </span>
                      <span
                        className="text-[11px] font-medium"
                        style={{
                          color: spotlightTemplate.isDark
                            ? "rgba(255,255,255,0.6)"
                            : "rgba(0,0,0,0.6)",
                        }}
                      >
                        {spotlightTemplate.fonts.display} + {spotlightTemplate.fonts.body}
                      </span>
                    </div>

                    <h3
                      className="font-display mt-3 text-2xl leading-tight font-bold sm:text-4xl"
                      style={{ color: spotlightTemplate.isDark ? "#ffffff" : "#111111" }}
                    >
                      {spotlightDefaults.heroHeadline}
                    </h3>
                    <p
                      className="mt-3 max-w-lg text-xs leading-relaxed sm:text-sm"
                      style={{
                        color: spotlightTemplate.isDark
                          ? "rgba(255,255,255,0.72)"
                          : "rgba(17,17,17,0.7)",
                      }}
                    >
                      {spotlightTemplate.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/studio/${spotlightTemplate.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold shadow-lg transition hover:brightness-110"
                        style={{
                          backgroundColor: spotlightTemplate.defaultAccent,
                          color:
                            spotlightTemplate.id === "agency-swiss-brutalist" ||
                            spotlightTemplate.id === "restaurant-noir-tasting" ||
                            spotlightTemplate.id === "realestate-marble-bronze"
                              ? "#0A0A0A"
                              : "#ffffff",
                        }}
                      >
                        Customize {spotlightTemplate.name}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        onClick={() => handleQuickZip(spotlightTemplate)}
                        className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold backdrop-blur-md transition"
                        style={{
                          borderColor: spotlightTemplate.isDark
                            ? "rgba(255,255,255,0.2)"
                            : "rgba(0,0,0,0.2)",
                          color: spotlightTemplate.isDark ? "#ffffff" : "#111111",
                        }}
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Next.js ZIP
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 md:col-span-5">
                    {spotlightDefaults.stats.map((s, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl p-4 backdrop-blur-md"
                        style={{
                          backgroundColor: spotlightTemplate.isDark
                            ? "rgba(255,255,255,0.05)"
                            : "rgba(0,0,0,0.05)",
                          border: spotlightTemplate.isDark
                            ? "1px solid rgba(255,255,255,0.1)"
                            : "1px solid rgba(0,0,0,0.08)",
                        }}
                      >
                        <div
                          className="font-display text-xl font-extrabold"
                          style={{
                            color: spotlightTemplate.isDark ? "#ffffff" : "#111111",
                          }}
                        >
                          {s.value}
                        </div>
                        <div
                          className="mt-0.5 text-[10px]"
                          style={{
                            color: spotlightTemplate.isDark
                              ? "rgba(255,255,255,0.55)"
                              : "rgba(0,0,0,0.6)",
                          }}
                        >
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Template Catalog */}
      <section id="templates" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Header & Search Controls */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-violet-400 uppercase">
              Curated Collection
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              10 business types. 30 modern designs.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : "Every template ships with its own typography pairing, layout structure, and ready-to-run Next.js export."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search styles, industries..."
                className="w-full rounded-xl border border-white/10 bg-zinc-900/80 py-2.5 pr-3.5 pl-10 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <div className="flex items-center rounded-xl border border-white/10 bg-zinc-900/80 p-1 text-xs">
              {(["all", "dark", "light"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setThemeFilter(mode)}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold capitalize transition ${
                    themeFilter === mode
                      ? "bg-white text-zinc-950 shadow-sm"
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
        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === "all"
                ? "border-white bg-white text-zinc-950 shadow-md shadow-white/10"
                : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            All Industries
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                selectedCategory === "all"
                  ? "bg-zinc-950/15 text-zinc-950"
                  : "bg-white/10 text-zinc-400"
              }`}
            >
              {TEMPLATES.length}
            </span>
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
                    ? "border-violet-400/70 bg-violet-500/20 text-white shadow-md shadow-violet-500/15"
                    : "border-white/10 bg-white/[0.025] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.shortName}
                <span className="text-[10px] opacity-60">{categoryCounts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        {/* Results bar */}
        <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
          <span>
            Showing <strong className="text-zinc-200">{filteredTemplates.length}</strong> of{" "}
            {TEMPLATES.length} templates
          </span>
          {(selectedCategory !== "all" || themeFilter !== "all" || search.trim()) && (
            <button
              onClick={() => {
                setSelectedCategory("all");
                setThemeFilter("all");
                setSearch("");
              }}
              className="font-medium text-violet-400 hover:text-violet-300 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Template Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => {
            const cat = BUSINESS_CATEGORIES.find((c) => c.id === template.category);
            return (
              <article
                key={template.id}
                className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <Link href={`/studio/${template.id}`} className="block overflow-hidden">
                  <TemplateCardPreview template={template} />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-violet-400">
                        {cat?.name}
                      </span>
                      <div className="flex items-center gap-1">
                        {template.palette.map((hex, i) => (
                          <span
                            key={i}
                            className="h-3 w-3 rounded-full border border-white/25 shadow-sm"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display mt-1.5 text-lg font-bold tracking-tight text-white">
                      {template.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {template.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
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
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
                    >
                      Customize Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      onClick={() => handleQuickZip(template)}
                      disabled={downloadingId === template.id}
                      title="Download standalone Next.js ZIP"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.09] disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {downloadingId === template.id ? "..." : "ZIP"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="glass-panel mt-12 rounded-2xl p-12 text-center">
            <p className="text-sm text-zinc-400">No templates matched your current filter.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setThemeFilter("all");
                setSearch("");
              }}
              className="mt-4 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-zinc-950"
            >
              Show All 30 Templates
            </button>
          </div>
        )}
      </section>

      {/* Export Engine & File Tree Showcase */}
      <section
        id="how-it-works"
        className="border-y border-white/[0.07] bg-[#08090E] py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">
                Clean Code Output
              </p>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Unzip, install, and ship to production in 60 seconds.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Every download generates a clean, self-contained Next.js 16 + Tailwind CSS v4
                repository with zero proprietary dependencies and all your custom content neatly
                typed in <code className="text-zinc-200">data/siteData.ts</code>.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Layers,
                    title: "1. Pick an Industry & Aesthetic",
                    desc: "Choose from 10 business types with 3 distinct modern visual directions each.",
                  },
                  {
                    icon: Zap,
                    title: "2. Enter Your Business Data Live",
                    desc: "Edit brand name, colors, hero, menu/services, pricing, and SEO with live responsive preview.",
                  },
                  {
                    icon: Code2,
                    title: "3. Download & Deploy Anywhere",
                    desc: "Export a clean Next.js ZIP and deploy free on Vercel, Netlify, or your own server.",
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">{step.title}</h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Exported Project Tree */}
            <div className="lg:col-span-6">
              <div className="glass-panel overflow-hidden rounded-2xl shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 font-mono text-zinc-300">
                    <FolderOpen className="h-4 w-4 text-violet-400" />
                    your-business-nextjs.zip
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    Next.js 16 · Tailwind v4
                  </span>
                </div>

                <div className="space-y-1.5 p-5 font-mono text-xs text-zinc-300">
                  {[
                    { path: "app/layout.tsx", note: "Google Fonts + your custom SEO metadata" },
                    { path: "app/page.tsx", note: "Renders your chosen template with siteData" },
                    { path: "app/globals.css", note: "Tailwind CSS v4 base setup" },
                    { path: "components/Template.tsx", note: "Clean, standalone React component" },
                    { path: "data/siteData.ts", note: "All your customized business content" },
                    { path: "package.json", note: "Next.js 16, React 19, Lucide Icons" },
                    { path: "LICENSE", note: "Permissive MIT License" },
                    { path: "README.md", note: "Quickstart & deploy guide" },
                  ].map((f) => (
                    <div
                      key={f.path}
                      className="flex items-center justify-between gap-4 rounded-lg px-2.5 py-1.5 transition hover:bg-white/[0.04]"
                    >
                      <span className="flex items-center gap-2 text-zinc-200">
                        <FileCode2 className="h-3.5 w-3.5 text-cyan-400" />
                        {f.path}
                      </span>
                      <span className="hidden truncate text-[11px] text-zinc-500 sm:inline">
                        {f.note}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 bg-black/50 px-5 py-3.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                    <Terminal className="h-3.5 w-3.5" />
                    npm install &amp;&amp; npm run dev
                  </div>
                  <button
                    onClick={handleCopyCmd}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:bg-white/10"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Source MIT License Section */}
      <section id="open-source" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-violet-950/45 via-[#0B0C14] to-cyan-950/35 p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                MIT Licensed · Open Source Forever
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Built for everyone. Free to use, modify, and ship commercially.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Every template and exported Next.js project is released under the permissive MIT
                License. No watermarks, no accounts, no paywalls, and no attribution required.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {[
                "100% Free Commercial Use",
                "Clean TypeScript & Tailwind v4",
                "Zero Lock-In or Telemetry",
                "Deploy to Vercel / Netlify / VPS",
                "Modify & Resell Client Sites",
                "Single-File Data Config",
              ].map((perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/35 px-3.5 py-3 text-xs font-medium text-zinc-200"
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
