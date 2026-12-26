"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Code2,
  CreditCard,
  Download,
  FileText,
  Globe,
  Laptop,
  LayoutGrid,
  ExternalLink,
  Maximize2,
  MessageSquareQuote,
  Minimize2,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RotateCcw,
  Smartphone,
  Tablet,
  Trash2,
} from "lucide-react";
import { TEMPLATES, getTemplateById, getTemplatesByCategory } from "../../lib/templates/registry";
import { CATEGORY_DEFAULTS } from "../../lib/templates/defaults";
import { BUSINESS_CATEGORIES, getCategoryById } from "../../lib/templates/categories";
import { BusinessCategoryId, BusinessData } from "../../lib/templates/types";
import { saveDraft } from "../preview/draft";
import PreviewFrame from "./PreviewFrame";
import ReviewsPanel from "./ReviewsPanel";
import { useStudioData } from "./StudioDraftProvider";

type EditorTab = "brand" | "about" | "offerings" | "pricing" | "reviews" | "contact";
type ViewportMode = "desktop" | "tablet" | "mobile";

const INPUT_CLASS =
  "w-full rounded-xl border border-white/10 bg-[#0A0B11] px-3 py-2 text-base text-white placeholder-zinc-500 sm:text-[13px] outline-none transition focus:border-green-500/70 focus:ring-2 focus:ring-green-500/20";

export default function StudioClient({ templateId }: { templateId: string }) {
  const router = useRouter();
  const template = getTemplateById(templateId) || TEMPLATES[0];
  const category = getCategoryById(template.category)!;
  const siblingTemplates = useMemo(
    () => getTemplatesByCategory(template.category),
    [template.category]
  );

  const [data, setData] = useStudioData(template);

  const [activeTab, setActiveTab] = useState<EditorTab>("brand");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [openItemIdx, setOpenItemIdx] = useState<number>(0);
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  function handleCategorySwitch(newCategory: BusinessCategoryId) {
    const first = getTemplatesByCategory(newCategory)[0];
    if (first) {
      router.push(`/studio/${first.id}`);
    }
  }

  function handleTemplateSwitch(newTemplateId: string) {
    const target = getTemplateById(newTemplateId);
    if (!target) return;
    router.push(`/studio/${target.id}`);
  }

  function handleReset() {
    setData(() => ({
      ...CATEGORY_DEFAULTS[template.category],
      accentColor: template.defaultAccent,
    }));
    showToast("Reset to template defaults");
  }

  function handleCopyConfig() {
    const code = `export const siteData = ${JSON.stringify(data, null, 2)};\n`;
    navigator.clipboard?.writeText(code);
    showToast("Copied siteData.ts to clipboard");
  }

  async function handleDownloadZip() {
    try {
      setIsExporting(true);
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: template.id,
          data,
        }),
      });
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const slug =
        data.businessName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || "business-site";
      a.href = url;
      a.download = `${slug}-${template.id}-nextjs.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`Downloaded ${slug}-${template.id}-nextjs.zip`);
    } catch (err) {
      console.error(err);
      showToast("Export failed — please try again");
    } finally {
      setIsExporting(false);
    }
  }

  function updateField<K extends keyof BusinessData>(key: K, value: BusinessData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  const tabs: { id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "brand", label: "Brand", icon: Palette },
    { id: "about", label: "Story", icon: FileText },
    { id: "offerings", label: "Items", icon: LayoutGrid },
    { id: "pricing", label: "Pricing", icon: CreditCard },
    { id: "reviews", label: "Reviews", icon: MessageSquareQuote },
    { id: "contact", label: "Contact", icon: Globe },
  ];

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#050609] text-zinc-100">
      {/* Pro Studio Toolbar */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#090A0F]/95 px-3.5 py-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Gallery</span>
          </Link>

          {!fullscreen && (
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
              title={sidebarOpen ? "Hide Editor" : "Show Editor"}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-3.5 w-3.5" />
              ) : (
                <PanelLeftOpen className="h-3.5 w-3.5" />
              )}
              <span className="hidden md:inline">{sidebarOpen ? "Hide Panel" : "Customize"}</span>
            </button>
          )}

          <div className="hidden h-5 w-px bg-white/10 md:block" />

          {/* Business Category Select */}
          <select
            value={template.category}
            onChange={(e) => handleCategorySwitch(e.target.value as BusinessCategoryId)}
            className="rounded-xl border border-white/10 bg-[#10121A] px-3 py-1.5 text-xs font-semibold text-zinc-200 outline-none transition focus:border-green-500"
            aria-label="Business Type"
          >
            {BUSINESS_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Sibling Template Variant Pills */}
          <div className="hidden items-center gap-1 rounded-xl border border-white/10 bg-[#0D0F16] p-1 lg:flex">
            {siblingTemplates.map((sib) => {
              const active = sib.id === template.id;
              return (
                <button
                  key={sib.id}
                  onClick={() => handleTemplateSwitch(sib.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-white text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full border border-black/20"
                    style={{ backgroundColor: sib.defaultAccent }}
                  />
                  {sib.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Viewport Switcher */}
          <div className="hidden items-center rounded-xl border border-white/10 bg-[#0D0F16] p-0.5 sm:flex">
            {(
              [
                { id: "desktop", icon: Laptop, label: "Desktop (100%)" },
                { id: "tablet", icon: Tablet, label: "Tablet (768px)" },
                { id: "mobile", icon: Smartphone, label: "Mobile (390px)" },
              ] as const
            ).map((vp) => {
              const Icon = vp.icon;
              return (
                <button
                  key={vp.id}
                  onClick={() => setViewport(vp.id)}
                  aria-label={vp.label}
                  aria-pressed={viewport === vp.id}
                  title={vp.label}
                  className={`rounded-lg p-1.5 transition ${
                    viewport === vp.id
                      ? "bg-white text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>

          <a
            href={`/preview/${template.id}?draft`}
            target="_blank"
            rel="noreferrer"
            onClick={() => saveDraft(template.id, data)}
            title="Open your site full page in a new tab"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Preview</span>
          </a>

          <button
            onClick={() => setFullscreen((v) => !v)}
            title={fullscreen ? "Exit Fullscreen Preview" : "Fullscreen Preview"}
            className="hidden rounded-xl border border-white/10 bg-white/[0.03] p-2 text-zinc-300 transition hover:border-white/25 hover:text-white sm:inline-flex"
          >
            {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>

          <button
            onClick={handleCopyConfig}
            title="Copy siteData.ts JSON"
            className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white xl:inline-flex"
          >
            <Code2 className="h-3.5 w-3.5" />
            Copy Data
          </button>

          <button
            onClick={handleReset}
            aria-label="Reset to defaults"
            title="Reset to defaults"
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-2 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={handleDownloadZip}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" />
            {isExporting ? "Preparing..." : "Download"}
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Customizer Sidebar */}
        {sidebarOpen && !fullscreen && (
          <aside className="flex w-full shrink-0 flex-col border-r border-white/[0.08] bg-[#08090F] sm:w-[375px] lg:w-[405px]">
            {/* Mobile Sibling Switcher */}
            <div className="flex gap-1.5 border-b border-white/[0.08] p-2.5 lg:hidden">
              {siblingTemplates.map((sib) => (
                <button
                  key={sib.id}
                  onClick={() => handleTemplateSwitch(sib.id)}
                  className={`flex-1 truncate rounded-lg px-2 py-1.5 text-[11px] font-semibold ${
                    sib.id === template.id
                      ? "bg-white text-zinc-950"
                      : "bg-zinc-900 text-zinc-400"
                  }`}
                >
                  {sib.name}
                </button>
              ))}
            </div>

            {/* Icon Tabs */}
            <div className="grid grid-cols-6 gap-1 border-b border-white/[0.08] bg-[#06070B] p-1.5 text-[10px]">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 rounded-xl py-2 font-semibold transition ${
                      active
                        ? "bg-white/10 text-white shadow-inner"
                        : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-300"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Editor Form */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4 text-xs">
              {activeTab === "brand" && (
                <>
                  <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                        Brand Identity
                      </h3>
                      <span className="text-[10px] text-zinc-500">{template.aesthetic}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <label className="space-y-1">
                        <span className="text-[11px] text-zinc-400">Business Name</span>
                        <input
                          value={data.businessName}
                          onChange={(e) => updateField("businessName", e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-[11px] text-zinc-400">Logo Wordmark</span>
                        <input
                          value={data.logoText}
                          onChange={(e) => updateField("logoText", e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Tagline</span>
                      <input
                        value={data.tagline}
                        onChange={(e) => updateField("tagline", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>

                    {template.isDark && (
                      <label className="block space-y-1 pt-1">
                        <span className="text-[11px] text-zinc-400">Color mode</span>
                        <select
                          value={data.appearance ?? "both"}
                          onChange={(e) =>
                            updateField("appearance", e.target.value as BusinessData["appearance"])
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="both">Light and dark, visitors can switch</option>
                          <option value="light">Light only</option>
                          <option value="dark">Dark only</option>
                        </select>
                      </label>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] text-zinc-400">Accent Color</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={data.accentColor}
                          onChange={(e) => updateField("accentColor", e.target.value)}
                          className="h-8 w-9 cursor-pointer rounded-lg border border-white/15 bg-transparent"
                        />
                        <input
                          value={data.accentColor}
                          onChange={(e) => updateField("accentColor", e.target.value)}
                          className="w-24 rounded-xl border border-white/10 bg-[#0A0B11] px-2.5 py-1.5 font-mono text-[11px] text-white outline-none"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {[...new Set([
                            template.defaultAccent,
                            "#8B5CF6",
                            "#10B981",
                            "#F59E0B",
                            "#F43F5E",
                            "#3B82F6",
                          ])].map((hex) => (
                            <button
                              key={hex}
                              aria-label={`Use accent color ${hex}`}
                              type="button"
                              onClick={() => updateField("accentColor", hex)}
                              className={`h-7 w-7 rounded-full border transition hover:scale-110 ${
                                data.accentColor.toLowerCase() === hex.toLowerCase()
                                  ? "border-white ring-2 ring-white/30"
                                  : "border-white/25"
                              }`}
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      Hero Section
                    </h3>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Eyebrow Badge</span>
                      <input
                        value={data.heroBadge}
                        onChange={(e) => updateField("heroBadge", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Main Headline</span>
                      <textarea
                        rows={2}
                        value={data.heroHeadline}
                        onChange={(e) => updateField("heroHeadline", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Subheadline</span>
                      <textarea
                        rows={3}
                        value={data.heroSubheadline}
                        onChange={(e) => updateField("heroSubheadline", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <label className="space-y-1">
                        <span className="text-[11px] text-zinc-400">Primary CTA</span>
                        <input
                          value={data.primaryCta}
                          onChange={(e) => updateField("primaryCta", e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-[11px] text-zinc-400">Secondary CTA</span>
                        <input
                          value={data.secondaryCta}
                          onChange={(e) => updateField("secondaryCta", e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                    </div>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Hero Photo URL</span>
                      <input
                        value={data.heroImage}
                        onChange={(e) => updateField("heroImage", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Second Photo URL</span>
                      <input
                        value={data.secondaryImage}
                        onChange={(e) => updateField("secondaryImage", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>
                </>
              )}

              {activeTab === "about" && (
                <div className="space-y-4">
                  <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      Story &amp; Positioning
                    </h3>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Section Label</span>
                      <input
                        value={data.aboutLabel}
                        onChange={(e) => updateField("aboutLabel", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Headline</span>
                      <textarea
                        rows={2}
                        value={data.aboutHeadline}
                        onChange={(e) => updateField("aboutHeadline", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Description</span>
                      <textarea
                        rows={3}
                        value={data.aboutDescription}
                        onChange={(e) => updateField("aboutDescription", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      Key Metrics
                    </h3>
                    {data.stats.map((stat, idx) => (
                      <div key={idx} className="grid grid-cols-2 gap-2">
                        <input
                          value={stat.value}
                          onChange={(e) => {
                            const next = [...data.stats];
                            next[idx] = { ...next[idx], value: e.target.value };
                            updateField("stats", next);
                          }}
                          placeholder="Value"
                          className={INPUT_CLASS}
                        />
                        <input
                          value={stat.label}
                          onChange={(e) => {
                            const next = [...data.stats];
                            next[idx] = { ...next[idx], label: e.target.value };
                            updateField("stats", next);
                          }}
                          placeholder="Label"
                          className={INPUT_CLASS}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "offerings" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      {category.offeringsTerm} ({data.offerings.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [
                          ...data.offerings,
                          {
                            id: `item-${Date.now()}`,
                            title: "New Item",
                            subtitle: "Featured",
                            description: "Short compelling description for your offering.",
                            price: "$99",
                            badge: "New",
                            meta: "Details",
                            image: data.secondaryImage,
                          },
                        ];
                        updateField("offerings", next);
                        setOpenItemIdx(next.length - 1);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-green-500/20 px-2.5 py-1 text-[11px] font-semibold text-green-300 transition hover:bg-green-500/30"
                    >
                      <Plus className="h-3 w-3" /> Add Item
                    </button>
                  </div>

                  <input
                    value={data.offeringsHeadline}
                    onChange={(e) => updateField("offeringsHeadline", e.target.value)}
                    placeholder="Section Headline"
                    className={INPUT_CLASS}
                  />

                  <div className="space-y-2.5">
                    {data.offerings.map((item, idx) => {
                      const isOpen = openItemIdx === idx;
                      return (
                        <div
                          key={item.id}
                          className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]"
                        >
                          <div className="flex items-center justify-between px-3.5 py-2.5">
                            <button
                              type="button"
                              onClick={() => setOpenItemIdx(isOpen ? -1 : idx)}
                              className="flex flex-1 items-center gap-2 text-left"
                            >
                              <ChevronDown
                                className={`h-3.5 w-3.5 text-zinc-500 transition ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                              <span className="truncate font-semibold text-zinc-200">
                                {item.title || `Item #${idx + 1}`}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateField(
                                  "offerings",
                                  data.offerings.filter((_, i) => i !== idx)
                                )
                              }
                              className="p-1 text-zinc-500 transition hover:text-rose-400"
                              title="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {isOpen && (
                            <div className="space-y-2 border-t border-white/[0.07] p-3.5">
                              <input
                                value={item.title}
                                onChange={(e) => {
                                  const next = [...data.offerings];
                                  next[idx] = { ...next[idx], title: e.target.value };
                                  updateField("offerings", next);
                                }}
                                placeholder="Title"
                                className={INPUT_CLASS}
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  value={item.subtitle || ""}
                                  onChange={(e) => {
                                    const next = [...data.offerings];
                                    next[idx] = { ...next[idx], subtitle: e.target.value };
                                    updateField("offerings", next);
                                  }}
                                  placeholder="Subtitle"
                                  className={INPUT_CLASS}
                                />
                                <input
                                  value={item.price || ""}
                                  onChange={(e) => {
                                    const next = [...data.offerings];
                                    next[idx] = { ...next[idx], price: e.target.value };
                                    updateField("offerings", next);
                                  }}
                                  placeholder="Price / Metric"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <textarea
                                rows={2}
                                value={item.description}
                                onChange={(e) => {
                                  const next = [...data.offerings];
                                  next[idx] = { ...next[idx], description: e.target.value };
                                  updateField("offerings", next);
                                }}
                                placeholder="Description"
                                className={INPUT_CLASS}
                              />
                              <input
                                value={item.image || ""}
                                onChange={(e) => {
                                  const next = [...data.offerings];
                                  next[idx] = { ...next[idx], image: e.target.value };
                                  updateField("offerings", next);
                                }}
                                placeholder="Image URL"
                                className={INPUT_CLASS}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "pricing" && (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      {category.pricingTerm}
                    </h3>
                    <input
                      value={data.pricingHeadline}
                      onChange={(e) => updateField("pricingHeadline", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  {data.pricingTiers.map((tier, idx) => (
                    <div
                      key={tier.id}
                      className="space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          value={tier.name}
                          onChange={(e) => {
                            const next = [...data.pricingTiers];
                            next[idx] = { ...next[idx], name: e.target.value };
                            updateField("pricingTiers", next);
                          }}
                          placeholder="Tier Name"
                          className={INPUT_CLASS}
                        />
                        <input
                          value={tier.price}
                          onChange={(e) => {
                            const next = [...data.pricingTiers];
                            next[idx] = { ...next[idx], price: e.target.value };
                            updateField("pricingTiers", next);
                          }}
                          placeholder="Price"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <input
                        value={tier.description}
                        onChange={(e) => {
                          const next = [...data.pricingTiers];
                          next[idx] = { ...next[idx], description: e.target.value };
                          updateField("pricingTiers", next);
                        }}
                        placeholder="Short summary"
                        className={INPUT_CLASS}
                      />
                      <textarea
                        rows={3}
                        value={tier.features.join("\n")}
                        onChange={(e) => {
                          const next = [...data.pricingTiers];
                          next[idx] = {
                            ...next[idx],
                            features: e.target.value.split("\n"),
                          };
                          updateField("pricingTiers", next);
                        }}
                        onBlur={() =>
                          updateField(
                            "pricingTiers",
                            data.pricingTiers.map((t) => ({
                              ...t,
                              features: t.features.filter((f) => f.trim()),
                            }))
                          )
                        }
                        placeholder="One feature per line"
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "reviews" && (
                <ReviewsPanel data={data} update={updateField} inputClass={INPUT_CLASS} />
              )}

              {activeTab === "contact" && (
                <div className="space-y-4">
                  <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      Contact &amp; Location
                    </h3>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Email</span>
                      <input
                        value={data.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Phone</span>
                      <input
                        value={data.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Address</span>
                      <input
                        value={data.address}
                        onChange={(e) => updateField("address", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Hours</span>
                      <input
                        value={data.hours}
                        onChange={(e) => updateField("hours", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">Final CTA Headline</span>
                      <input
                        value={data.ctaHeadline}
                        onChange={(e) => updateField("ctaHeadline", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      Social Links
                    </h3>
                    {(
                      [
                        ["website", "Website"],
                        ["instagram", "Instagram"],
                        ["linkedin", "LinkedIn"],
                        ["twitter", "X"],
                        ["github", "GitHub"],
                      ] as const
                    ).map(([key, label]) => (
                      <label key={key} className="block space-y-1">
                        <span className="text-[11px] text-zinc-400">{label}</span>
                        <input
                          type="url"
                          placeholder="Leave empty to hide"
                          value={data.socials[key] ?? ""}
                          onChange={(e) =>
                            updateField("socials", { ...data.socials, [key]: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </label>
                    ))}
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
                      SEO Metadata (Exported in layout.tsx)
                    </h3>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">SEO Page Title</span>
                      <input
                        value={data.seoTitle}
                        onChange={(e) => updateField("seoTitle", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] text-zinc-400">SEO Description</span>
                      <textarea
                        rows={2}
                        value={data.seoDescription}
                        onChange={(e) => updateField("seoDescription", e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        {/* Right Live Preview Stage */}
        <main className="studio-dot-bg flex min-w-0 flex-1 flex-col items-center overflow-hidden bg-[#0C0E14] p-3 sm:p-5">
          <div
            className="flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-2xl border border-white/12 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] transition-all duration-300 ease-out"
            style={{
              maxWidth:
                viewport === "mobile"
                  ? "390px"
                  : viewport === "tablet"
                  ? "768px"
                  : "100%",
            }}
          >
            {/* macOS Browser Chrome */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#12141D] px-4 py-2.5 text-[11px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#090B10] px-3 py-1 font-mono text-[10px] text-zinc-400">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: data.accentColor }}
                />
                <span>
                  {data.businessName.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yoursite"}.com
                </span>
              </div>

              <span className="hidden text-[10px] font-medium text-zinc-500 sm:inline">
                {template.name} · {template.aesthetic}
              </span>
            </div>

            {/* Live Rendered Template */}
            <PreviewFrame
              templateId={template.id}
              data={data}
              desktop={viewport === "desktop"}
            />
          </div>
        </main>
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-[#0A0F0D]/95 px-4 py-2.5 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-xl">
          <Check className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
