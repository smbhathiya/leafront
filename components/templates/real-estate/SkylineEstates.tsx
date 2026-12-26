"use client";

import React from "react";
import { ArrowRight, Building2, Check, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  FaqSection,
  MobileMenu,
  ModeToggle,
  Palette,
  PhoneLink,
  ReviewsSection,
  SiteBase,
  StorySection,
  TemplateTheme,
  readable,
  solid,
  themeVars,
  useMode,
} from "../shared";

const links = [
  { label: "Listings", href: "#listings" },
  { label: "Market", href: "#about" },
  { label: "Advisory", href: "#advisory" },
];

const DARK: Palette = {
  bg: "#0B0E14",
  surface: "#10141D",
  text: "#F1F5F9",
  muted: "#9BA9BD",
  line: "#232A38",
};

const LIGHT: Palette = {
  bg: "#F6F8FB",
  surface: "#E8EDF5",
  text: "#0F172A",
  muted: "#4B5A70",
  line: "#CBD5E3",
};

export default function SkylineEstates({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#3B82F6";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Sleek Brokerage Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5" style={{ color: accentText }} />
            <span
              className="text-base font-bold tracking-wide uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.logoText}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-(--muted) md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#advisor"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-lg px-4 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#advisor" }} />
          </div>
        </div>
      </header>

      {/* Modern Midnight Portal Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
              style={{ backgroundColor: `${accent}22`, color: accentText }}
            >
              {data.heroBadge}
            </span>
            <h1
              className="mt-5 text-4xl leading-tight font-extrabold tracking-tight text-(--text) sm:text-6xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-(--muted) sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#listings"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-semibold"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#advisor"
                className="inline-flex items-center rounded-xl border border-(--line) bg-(--text)/[0.04] px-6 py-3.5 text-xs font-semibold text-(--text) hover:bg-(--text)/10"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-(--line) bg-(--surface) p-2">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-80 w-full rounded-xl object-cover sm:h-96"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="rounded-xl border border-(--line) bg-(--surface)/70 p-5">
              <div className="text-2xl font-extrabold text-(--text)">{s.value}</div>
              <div className="mt-1 text-xs text-(--muted)">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-(--line) bg-(--surface) transition hover:border-(--muted)"
            >
              <div className="relative">
                <img
                  src={item.image || data.secondaryImage}
                  alt={item.title}
                  className="h-60 w-full object-cover"
                />
                {item.badge && (
                  <span
                    className="absolute top-3 left-3 rounded-md px-2.5 py-1 text-[11px] font-bold uppercase"
                    style={solid(accent)}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-(--text)">{item.title}</h3>
                    <p className="text-xs text-(--muted)">{item.subtitle}</p>
                  </div>
                  <span className="text-lg font-bold" style={{ color: accentText }}>
                    {item.price}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-(--muted)">{item.description}</p>
                {item.meta && (
                  <div className="mt-4 rounded-lg bg-(--text)/[0.04] px-3 py-2 text-[11px] font-medium text-(--muted)">
                    {item.meta}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="about" />

      {/* Advisory Tiers */}
      <section id="advisory" className="border-y border-(--line) bg-(--surface) px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-(--text)"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border border-(--line) bg-(--surface) p-6"
              >
                <div>
                  <h3 className="text-base font-bold text-(--text)">{tier.name}</h3>
                  <div className="mt-2 text-2xl font-bold" style={{ color: accentText }}>
                    {tier.price} <span className="text-xs text-(--muted)">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-(--muted)">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-(--muted)">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accentText }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#advisor"
                  className="mt-6 block rounded-lg min-h-11 py-3.5 text-center text-xs font-semibold"
                  style={tier.highlighted ? solid(accent) : { backgroundColor: "color-mix(in srgb, var(--text) 10%, transparent)", color: "var(--text)" }}
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="advisor" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-(--text)">{data.ctaHeadline}</h2>
            <p className="mt-1 text-xs text-(--muted)">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-sm text-(--muted) sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end"><Phone className="h-3.5 w-3.5" /> <PhoneLink phone={data.phone} /></div>
            <div className="flex items-center gap-1.5 sm:justify-end"><MapPin className="h-3.5 w-3.5" /> {data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["email", "hours"]} />
    </div>
  );
}
