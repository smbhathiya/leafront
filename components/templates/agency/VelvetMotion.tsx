"use client";

import React from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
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
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Retainers", href: "#retainers" },
  { label: "Contact", href: "#contact" },
];

const DARK: Palette = {
  bg: "#08070C",
  surface: "#0E0C15",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#27242F",
};

const LIGHT: Palette = {
  bg: "#FAF8FB",
  surface: "#F1EDF3",
  text: "#1A141F",
  muted: "#5B5263",
  line: "#DCD4E0",
};

export default function VelvetMotion({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#F43F5E";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Outfit', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-lg font-bold tracking-wider uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-medium text-(--muted) md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Atmospheric Velvet Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute top-0 right-1/4 h-96 w-96 rounded-full opacity-25 blur-[130px]"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--text)/[0.04] px-4 py-1.5 text-xs text-(--muted)">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accentText }} />
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 max-w-4xl text-5xl leading-[1.03] font-bold tracking-tight text-(--text) sm:text-7xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-(--muted)">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold shadow-xl"
              style={solid(accent)}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-full border border-(--line) bg-(--text)/[0.04] px-7 py-3.5 text-xs font-semibold text-(--text) hover:bg-(--text)/10"
            >
              {data.secondaryCta}
            </a>
          </div>

          {/* Stats Glass Bar */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.stats.map((s, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-(--line) bg-(--text)/[0.03] p-5 backdrop-blur-md"
              >
                <div
                  className="text-3xl font-bold text-(--text)"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-(--muted)">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staggered Case Studies */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-(--text) sm:text-5xl"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.offerings.map((item, idx) => (
            <div
              key={item.id}
              className={`group overflow-hidden rounded-3xl border border-(--line) bg-(--surface) transition hover:border-(--muted) ${
                idx % 2 === 1 ? "md:mt-10" : ""
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={item.image || data.heroImage}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: accentText }} className="font-semibold">
                    {item.subtitle || item.badge}
                  </span>
                  <span className="text-(--muted)">{item.meta}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-(--text)"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="studio" image />

      {/* Retainers */}
      <section id="retainers" className="border-y border-(--line) bg-(--text)/[0.02] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
              {data.pricingLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.pricingHeadline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-3xl border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "var(--line)",
                  backgroundColor: tier.highlighted ? `${accent}14` : "var(--surface)",
                }}
              >
                <div>
                  <h3 className="text-lg font-bold text-(--text)">{tier.name}</h3>
                  <div className="mt-3 text-4xl font-bold text-(--text)" style={{ fontFamily: "'Outfit', sans-serif" }}>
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
                  href="#contact"
                  className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-semibold"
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
      <footer id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              className="text-3xl font-bold text-(--text) sm:text-4xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-sm text-(--muted)">{data.ctaSubheadline}</p>
          </div>
          <div className="text-xs text-(--muted) md:text-right">
            <div className="font-semibold text-(--text)"><EmailLink email={data.email} /></div>
            <div className="mt-1"><PhoneLink phone={data.phone} /> · {data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["hours"]} />
    </div>
  );
}
