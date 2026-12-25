"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Download,
  Laptop,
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
import TemplateRenderer from "../templates/TemplateRenderer";

type EditorTab = "brand" | "about" | "offerings" | "pricing" | "contact";
type ViewportMode = "desktop" | "tablet" | "mobile";

export default function StudioClient({ templateId }: { templateId: string }) {
  const router = useRouter();
  const template = getTemplateById(templateId) || TEMPLATES[0];
  const category = getCategoryById(template.category)!;
  const siblingTemplates = useMemo(
    () => getTemplatesByCategory(template.category),
    [template.category]
  );

  const [data, setData] = useState<BusinessData>(() => ({
    ...CATEGORY_DEFAULTS[template.category],
    accentColor: template.defaultAccent,
  }));

  const [activeTab, setActiveTab] = useState<EditorTab>("brand");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportedOnce, setExportedOnce] = useState(false);

  function handleCategorySwitch(newCategory: BusinessCategoryId) {
    const first = getTemplatesByCategory(newCategory)[0];
    if (first) {
      setData({
        ...CATEGORY_DEFAULTS[newCategory],
        accentColor: first.defaultAccent,
      });
      router.push(`/studio/${first.id}`);
    }
  }

  function handleTemplateSwitch(newTemplateId: string) {
    const target = getTemplateById(newTemplateId);
    if (!target) return;
    setData((prev) => ({
      ...prev,
      accentColor: target.defaultAccent,
    }));
    router.push(`/studio/${target.id}`);
  }

  function handleReset() {
    setData({
      ...CATEGORY_DEFAULTS[template.category],
      accentColor: template.defaultAccent,
    });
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
      setExportedOnce(true);
      setTimeout(() => setExportedOnce(false), 3500);
    } catch (err) {
      console.error(err);
      alert("Failed to generate Next.js ZIP. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }

  function updateField<K extends keyof BusinessData>(key: K, value: BusinessData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#07080C] text-zinc-100">
      {/* Top Studio Bar */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0A0B10] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Gallery
          </Link>

          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
            title={sidebarOpen ? "Hide Editor" : "Show Editor"}
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-3.5 w-3.5" />
            ) : (
              <PanelLeftOpen className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{sidebarOpen ? "Hide Editor" : "Edit Data"}</span>
          </button>

          <div className="hidden h-5 w-px bg-white/10 md:block" />

          {/* Business Type Selector */}
          <select
            value={template.category}
            onChange={(e) => handleCategorySwitch(e.target.value as BusinessCategoryId)}
            className="rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 outline-none focus:border-violet-500"
            aria-label="Business Type"
          >
            {BUSINESS_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Sibling Template Switcher */}
          <div className="hidden items-center rounded-lg border border-white/10 bg-zinc-900 p-0.5 lg:flex">
            {siblingTemplates.map((sib) => (
              <button
                key={sib.id}
                onClick={() => handleTemplateSwitch(sib.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  sib.id === template.id
                    ? "bg-white text-zinc-950"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {sib.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right Controls: Viewport + Reset + Export */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center rounded-lg border border-white/10 bg-zinc-900 p-0.5 sm:flex">
            {(
              [
                { id: "desktop", icon: Laptop, label: "Desktop" },
                { id: "tablet", icon: Tablet, label: "Tablet" },
                { id: "mobile", icon: Smartphone, label: "Mobile" },
              ] as const
            ).map((vp) => {
              const Icon = vp.icon;
              return (
                <button
                  key={vp.id}
                  onClick={() => setViewport(vp.id)}
                  title={vp.label}
                  className={`rounded-md p-1.5 transition ${
                    viewport === vp.id
                      ? "bg-white text-zinc-950"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>

          <button
            onClick={handleReset}
            title="Reset to template defaults"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Reset</span>
          </button>

          <button
            onClick={handleDownloadZip}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-500 px-3.5 py-1.5 text-xs font-bold text-zinc-950 shadow-lg shadow-violet-500/20 transition hover:brightness-110 disabled:opacity-60"
          >
            {exportedOnce ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                Downloaded ZIP!
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5 stroke-[2.5]" />
                {isExporting ? "Packaging Next.js..." : "Download Next.js (.zip)"}
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Customizer Sidebar */}
        {sidebarOpen && (
          <aside className="flex w-full shrink-0 flex-col border-r border-white/10 bg-[#0B0C12] sm:w-[370px] lg:w-[400px]">
            {/* Mobile Template Switcher */}
            <div className="flex gap-1.5 border-b border-white/10 p-2.5 lg:hidden">
              {siblingTemplates.map((sib) => (
                <button
                  key={sib.id}
                  onClick={() => handleTemplateSwitch(sib.id)}
                  className={`flex-1 truncate rounded-md px-2 py-1 text-[11px] font-medium ${
                    sib.id === template.id
                      ? "bg-white text-zinc-950"
                      : "bg-zinc-900 text-zinc-400"
                  }`}
                >
                  {sib.name}
                </button>
              ))}
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-5 border-b border-white/10 bg-zinc-950/60 p-1 text-[11px]">
              {(
                [
                  { id: "brand", label: "Brand" },
                  { id: "about", label: "About" },
                  { id: "offerings", label: "Items" },
                  { id: "pricing", label: "Pricing" },
                  { id: "contact", label: "Contact" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md py-1.5 font-semibold transition ${
                    activeTab === tab.id
                      ? "bg-white/10 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Scrollable Form Fields */}
            <div className="flex-1 space-y-5 overflow-y-auto p-4 text-xs">
              {activeTab === "brand" && (
                <>
                  <div className="space-y-3">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                      Identity &amp; Theme
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5">
                      <label className="space-y-1">
                        <span className="text-zinc-400">Business Name</span>
                        <input
                          value={data.businessName}
                          onChange={(e) => updateField("businessName", e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-zinc-400">Logo Wordmark</span>
                        <input
                          value={data.logoText}
                          onChange={(e) => updateField("logoText", e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-zinc-400">Tagline</span>
                      <input
                        value={data.tagline}
                        onChange={(e) => updateField("tagline", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                      />
                    </label>

                    <div className="space-y-1.5">
                      <span className="text-zinc-400">Accent Color</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={data.accentColor}
                          onChange={(e) => updateField("accentColor", e.target.value)}
                          className="h-8 w-10 cursor-pointer rounded border border-white/15 bg-transparent"
                        />
                        <input
                          value={data.accentColor}
                          onChange={(e) => updateField("accentColor", e.target.value)}
                          className="w-28 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 font-mono text-white outline-none"
                        />
                        <div className="flex gap-1">
                          {[template.defaultAccent, "#8B5CF6", "#10B981", "#F59E0B", "#F43F5E", "#3B82F6"].map(
                            (hex) => (
                              <button
                                key={hex}
                                type="button"
                                onClick={() => updateField("accentColor", hex)}
                                className="h-5 w-5 rounded-full border border-white/25"
                                style={{ backgroundColor: hex }}
                              />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-white/10 pt-4">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                      Hero Section
                    </h3>
                    <label className="block space-y-1">
                      <span className="text-zinc-400">Top Badge</span>
                      <input
                        value={data.heroBadge}
                        onChange={(e) => updateField("heroBadge", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-zinc-400">Headline</span>
                      <textarea
                        rows={2}
                        value={data.heroHeadline}
                        onChange={(e) => updateField("heroHeadline", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-zinc-400">Subheadline</span>
                      <textarea
                        rows={3}
                        value={data.heroSubheadline}
                        onChange={(e) => updateField("heroSubheadline", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                      />
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <label className="space-y-1">
                        <span className="text-zinc-400">Primary Button</span>
                        <input
                          value={data.primaryCta}
                          onChange={(e) => updateField("primaryCta", e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-zinc-400">Secondary Button</span>
                        <input
                          value={data.secondaryCta}
                          onChange={(e) => updateField("secondaryCta", e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                        />
                      </label>
                    </div>
                    <label className="block space-y-1">
                      <span className="text-zinc-400">Hero Image URL</span>
                      <input
                        value={data.heroImage}
                        onChange={(e) => updateField("heroImage", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                      />
                    </label>
                  </div>
                </>
              )}

              {activeTab === "about" && (
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Story &amp; Key Metrics
                  </h3>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Section Eyebrow</span>
                    <input
                      value={data.aboutLabel}
                      onChange={(e) => updateField("aboutLabel", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">About Headline</span>
                    <textarea
                      rows={2}
                      value={data.aboutHeadline}
                      onChange={(e) => updateField("aboutHeadline", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">About Description</span>
                    <textarea
                      rows={3}
                      value={data.aboutDescription}
                      onChange={(e) => updateField("aboutDescription", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none focus:border-violet-500"
                    />
                  </label>

                  <div className="space-y-2 border-t border-white/10 pt-3">
                    <span className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                      Highlight Metrics
                    </span>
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
                          className="rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-white outline-none"
                        />
                        <input
                          value={stat.label}
                          onChange={(e) => {
                            const next = [...data.stats];
                            next[idx] = { ...next[idx], label: e.target.value };
                            updateField("stats", next);
                          }}
                          placeholder="Label"
                          className="rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-white outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "offerings" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                      {category.offeringsTerm}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateField("offerings", [
                          ...data.offerings,
                          {
                            id: `item-${Date.now()}`,
                            title: "New Item",
                            subtitle: "Category",
                            description: "Short compelling description for your offering.",
                            price: "$99",
                            badge: "Featured",
                            meta: "Details",
                            image: data.secondaryImage,
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
                    >
                      <Plus className="h-3 w-3" /> Add Item
                    </button>
                  </div>

                  <label className="block space-y-1">
                    <span className="text-zinc-400">Section Headline</span>
                    <input
                      value={data.offeringsHeadline}
                      onChange={(e) => updateField("offeringsHeadline", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>

                  {data.offerings.map((item, idx) => (
                    <div
                      key={item.id}
                      className="space-y-2 rounded-xl border border-white/10 bg-zinc-900/60 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-300">Item #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              "offerings",
                              data.offerings.filter((_, i) => i !== idx)
                            )
                          }
                          className="text-zinc-500 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        value={item.title}
                        onChange={(e) => {
                          const next = [...data.offerings];
                          next[idx] = { ...next[idx], title: e.target.value };
                          updateField("offerings", next);
                        }}
                        placeholder="Title"
                        className="w-full rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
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
                          className="rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
                        />
                        <input
                          value={item.price || ""}
                          onChange={(e) => {
                            const next = [...data.offerings];
                            next[idx] = { ...next[idx], price: e.target.value };
                            updateField("offerings", next);
                          }}
                          placeholder="Price / Tag"
                          className="rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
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
                        className="w-full rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "pricing" && (
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    {category.pricingTerm}
                  </h3>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Section Headline</span>
                    <input
                      value={data.pricingHeadline}
                      onChange={(e) => updateField("pricingHeadline", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>

                  {data.pricingTiers.map((tier, idx) => (
                    <div
                      key={tier.id}
                      className="space-y-2 rounded-xl border border-white/10 bg-zinc-900/60 p-3"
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
                          className="rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
                        />
                        <input
                          value={tier.price}
                          onChange={(e) => {
                            const next = [...data.pricingTiers];
                            next[idx] = { ...next[idx], price: e.target.value };
                            updateField("pricingTiers", next);
                          }}
                          placeholder="Price"
                          className="rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
                        />
                      </div>
                      <input
                        value={tier.description}
                        onChange={(e) => {
                          const next = [...data.pricingTiers];
                          next[idx] = { ...next[idx], description: e.target.value };
                          updateField("pricingTiers", next);
                        }}
                        placeholder="Short description"
                        className="w-full rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
                      />
                      <textarea
                        rows={3}
                        value={tier.features.join("\n")}
                        onChange={(e) => {
                          const next = [...data.pricingTiers];
                          next[idx] = {
                            ...next[idx],
                            features: e.target.value.split("\n").filter(Boolean),
                          };
                          updateField("pricingTiers", next);
                        }}
                        placeholder="One feature per line"
                        className="w-full rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-white outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "contact" && (
                <div className="space-y-3.5">
                  <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Contact &amp; Footer CTA
                  </h3>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Email</span>
                    <input
                      value={data.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Phone</span>
                    <input
                      value={data.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Address / Location</span>
                    <input
                      value={data.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Hours</span>
                    <input
                      value={data.hours}
                      onChange={(e) => updateField("hours", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-zinc-400">Final CTA Headline</span>
                    <input
                      value={data.ctaHeadline}
                      onChange={(e) => updateField("ctaHeadline", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                    />
                  </label>

                  <div className="space-y-2.5 border-t border-white/10 pt-3">
                    <h3 className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                      SEO Metadata (Exported in layout.tsx)
                    </h3>
                    <label className="block space-y-1">
                      <span className="text-zinc-400">Page Title</span>
                      <input
                        value={data.seoTitle}
                        onChange={(e) => updateField("seoTitle", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-zinc-400">Meta Description</span>
                      <textarea
                        rows={2}
                        value={data.seoDescription}
                        onChange={(e) => updateField("seoDescription", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-white outline-none"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        {/* Right Live Preview Area */}
        <main className="flex flex-1 flex-col items-center overflow-auto bg-[#0E1017] p-3 sm:p-5">
          <div
            className="w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl transition-all duration-300"
            style={{
              maxWidth:
                viewport === "mobile"
                  ? "390px"
                  : viewport === "tablet"
                  ? "768px"
                  : "100%",
            }}
          >
            {/* Subtle Browser Chrome */}
            <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900 px-4 py-2 text-[11px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
              </div>
              <div className="rounded-md bg-zinc-950 px-3 py-0.5 font-mono text-[10px] text-zinc-500">
                {data.businessName.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yoursite"}.com ·{" "}
                {template.name}
              </div>
              <span className="text-[10px] text-zinc-500">{template.aesthetic}</span>
            </div>

            {/* Rendered Live Template */}
            <div className="max-h-[calc(100vh-125px)] overflow-y-auto">
              <TemplateRenderer templateId={template.id} data={data} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
