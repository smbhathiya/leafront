"use client";

import React from "react";
import { ArrowUpRight, Check, Dumbbell, MapPin, Clock } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  FaqSection,
  MobileMenu,
  ModeToggle,
  Palette,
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
  { label: "Training", href: "#pillars" },
  { label: "The Club", href: "#club" },
  { label: "Join", href: "#memberships" },
];

const DARK: Palette = {
  bg: "#09090B",
  surface: "#111115",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#3F3F46",
};

const LIGHT: Palette = {
  bg: "#F5F5F2",
  surface: "#E9E9E4",
  text: "#101012",
  muted: "#52525B",
  line: "#C9C9C2",
};

export default function KineticIron({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#D9F99D";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "bold",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Syne', sans-serif",
    headingClass: "text-xl font-extrabold uppercase sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Athletic Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div
            className="flex items-center gap-2 text-lg font-extrabold tracking-widest uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <Dumbbell className="h-5 w-5" style={{ color: accentText }} />
            {data.logoText}
          </div>
          <nav className="hidden items-center gap-7 text-xs font-bold tracking-wider text-(--muted) uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#memberships"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center px-5 py-2 text-xs font-extrabold tracking-wider uppercase"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#footer" }} />
          </div>
        </div>
      </header>

      {/* High-Voltage Athletic Hero */}
      <section className="relative overflow-hidden px-6 pt-16 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="inline-block border border-(--line) px-3 py-1 text-[11px] font-bold tracking-widest uppercase" style={{ color: accentText }}>
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 leading-[0.94] font-extrabold tracking-tight text-(--text) uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-(--muted)">{data.heroSubheadline}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#memberships"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-extrabold tracking-wider uppercase"
                  style={solid(accent, "dark")}
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#pillars"
                  className="inline-flex items-center border border-(--line) px-7 py-3.5 text-xs font-bold tracking-wider text-(--text) uppercase hover:bg-(--text)/10"
                >
                  {data.secondaryCta}
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-72 w-full object-cover grayscale contrast-125 sm:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Volt Stats Bar */}
      <section style={{ backgroundColor: accent }} className="text-zinc-950">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-zinc-950/15 sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, idx) => (
            <div key={idx} className="p-6">
              <div
                className="text-xl font-extrabold lg:text-4xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-bold tracking-wider uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Training Pillars */}
      <section id="pillars" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-xl font-extrabold uppercase sm:text-4xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div key={item.id} className="group overflow-hidden border border-(--line) bg-(--surface)">
              <img
                src={item.image || data.secondaryImage}
                alt={item.title}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase">
                  <span style={{ color: accentText }}>{item.subtitle}</span>
                  <span className="text-(--muted)">{item.meta}</span>
                </div>
                <h3
                  className="mt-2 text-lg font-extrabold lg:text-2xl text-(--text) uppercase"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="club" />

      {/* Memberships */}
      <section id="memberships" className="border-y border-(--line) bg-(--surface) px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-xl font-extrabold uppercase sm:text-4xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "var(--line)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div>
                  <div className="text-xs font-extrabold tracking-widest uppercase" style={{ color: accentText }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 text-2xl font-extrabold lg:text-3xl text-(--text)" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {tier.price}
                    <span className="text-xs font-normal text-(--muted)"> {tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-(--muted)">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-(--muted)">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accentText }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#footer"
                  className="mt-8 block min-h-11 py-3.5 text-center text-xs font-extrabold tracking-wider uppercase"
                  style={tier.highlighted ? solid(accent, "dark") : { backgroundColor: "color-mix(in srgb, var(--text) 10%, transparent)", color: "var(--text)" }}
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
      <footer id="footer" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-xl font-extrabold uppercase sm:text-4xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-xs text-(--muted)">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-sm text-(--muted) sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end"><MapPin className="h-3.5 w-3.5" style={{ color: accentText }} /> {data.address}</div>
            <div className="flex items-center gap-1.5 sm:justify-end"><Clock className="h-3.5 w-3.5" style={{ color: accentText }} /> {data.hours}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["email", "phone"]} />
    </div>
  );
}
