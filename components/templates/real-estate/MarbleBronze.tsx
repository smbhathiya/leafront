"use client";

import React from "react";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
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
  { label: "Estates", href: "#estates" },
  { label: "Advisory", href: "#advisory" },
  { label: "Representation", href: "#services" },
  { label: "Private Desk", href: "#concierge" },
];

const DARK: Palette = {
  bg: "#0F1412",
  surface: "#141B18",
  text: "#F3EFE7",
  muted: "#B5B2A9",
  line: "#2C332F",
};

const LIGHT: Palette = {
  bg: "#F7F5EF",
  surface: "#ECE8DE",
  text: "#1B211E",
  muted: "#5A5F59",
  line: "#D3CDBF",
};

export default function MarbleBronze({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C5A059";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "editorial",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", ...themeVars(theme) }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-[0.22em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-5 text-[11px] tracking-[0.18em] text-(--muted) uppercase md:flex lg:gap-8">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#concierge"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center border px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ borderColor: accent, color: accentText }}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#concierge" }} />
          </div>
        </div>
      </header>

      {/* Full-Bleed Architectural Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[560px] w-full">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-(--bg) via-(--bg)/85 to-(--bg)/60 sm:to-(--bg)/20" />

          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-14">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase" style={{ color: accentText }}>
              {data.heroBadge}
            </p>
            <h1
              className="mt-3 max-w-3xl text-5xl leading-[1.03] font-medium text-(--text) sm:text-7xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-(--muted)">{data.heroSubheadline}</p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#estates"
                className="inline-flex items-center gap-2 px-6 min-h-11 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
                style={solid(accent, "dark")}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#concierge"
                className="inline-flex items-center border border-(--line) px-6 min-h-11 py-3 text-xs font-semibold tracking-[0.16em] text-(--text) uppercase backdrop-blur-sm hover:bg-(--text)/10"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Volume Bar */}
        <div className="border-y border-(--line) bg-(--surface)">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-(--line) sm:grid-cols-4 sm:divide-y-0">
            {data.stats.map((s, idx) => (
              <div key={idx} className="px-6 py-6">
                <div
                  className="text-3xl font-semibold"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-[11px] tracking-wider text-(--muted) uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Estates Grid */}
      <section id="estates" className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase" style={{ color: accentText }}>
              {data.offeringsLabel}
            </p>
            <h2
              className="mt-2 text-4xl font-medium text-(--text) sm:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.offeringsHeadline}
            </h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.offerings.map((prop) => (
            <div
              key={prop.id}
              className="group overflow-hidden border border-(--line) bg-(--surface)"
            >
              <div className="relative overflow-hidden">
                <img
                  src={prop.image || data.secondaryImage}
                  alt={prop.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                {prop.badge && (
                  <span
                    className="absolute top-4 left-4 px-3 py-1 text-[11px] font-bold tracking-[0.18em] uppercase"
                    style={solid(accent, "dark")}
                  >
                    {prop.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-(--muted)">{prop.subtitle}</div>
                    <h3
                      className="mt-1 text-2xl font-medium text-(--text)"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {prop.title}
                    </h3>
                  </div>
                  <div
                    className="text-xl font-semibold"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
                  >
                    {prop.price}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-(--muted)">
                  {prop.description}
                </p>
                {prop.meta && (
                  <div className="mt-4 border-t border-(--line) pt-3 text-[11px] tracking-wider text-(--muted) uppercase">
                    {prop.meta}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="advisory" />

      {/* Representation Services */}
      <section id="services" className="border-y border-(--line) bg-(--surface) px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] tracking-[0.24em] uppercase" style={{ color: accentText }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-(--text)"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border border-(--line) bg-(--bg) p-7"
              >
                <div>
                  <div className="text-xs tracking-[0.18em] uppercase" style={{ color: accentText }}>
                    {tier.price} {tier.period}
                  </div>
                  <h3
                    className="mt-2 text-2xl font-medium text-(--text)"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-(--muted)">
                    {tier.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-(--line) pt-4 text-xs text-(--muted)">
                    {tier.features.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#concierge"
                  className="mt-7 block border min-h-11 py-3.5 text-center text-[11px] font-semibold tracking-[0.18em] uppercase"
                  style={{
                    borderColor: accent,
                    backgroundColor: tier.highlighted ? accent : "transparent",
                    color: tier.highlighted ? solid(accent, "dark").color : accentText,
                  }}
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
      <footer id="concierge" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2
              className="text-4xl font-medium text-(--text)"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 max-w-lg text-xs text-(--muted)">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1.5 text-sm text-(--muted)">
            <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" style={{ color: accentText }} /> <EmailLink email={data.email} /></div>
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" style={{ color: accentText }} /> <PhoneLink phone={data.phone} /></div>
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" style={{ color: accentText }} /> {data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["hours"]} />
    </div>
  );
}
