"use client";

import React from "react";
import { ArrowRight, Check, Scale, Phone, Mail, MapPin } from "lucide-react";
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
  { label: "Practices", href: "#practices" },
  { label: "The Firm", href: "#firm" },
  { label: "Advisory", href: "#mandates" },
  { label: "Contact", href: "#briefing" },
];

const DARK: Palette = {
  bg: "#0A111F",
  surface: "#0E172A",
  text: "#F1F5F9",
  muted: "#A3B1C6",
  line: "#25304A",
};

const LIGHT: Palette = {
  bg: "#F7F8FA",
  surface: "#ECEFF4",
  text: "#0E172A",
  muted: "#475569",
  line: "#CBD3DF",
};

export default function SovereignAdvisory({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C6A87C";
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
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Institutional Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2.5">
            <Scale className="h-4 w-4" style={{ color: accentText }} />
            <span
              className="text-xl tracking-[0.2em] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.logoText}
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-[11px] tracking-[0.16em] text-(--muted) uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#briefing"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center border px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase"
              style={{ borderColor: accent, color: accentText }}
            >
              Briefing
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#briefing" }} />
          </div>
        </div>
      </header>

      {/* Executive Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase" style={{ color: accentText }}>
            {data.heroBadge}
          </p>
          <h1
            className="mt-4 text-5xl leading-[1.03] font-medium text-(--text) sm:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-(--muted)">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#briefing"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#practices"
              className="inline-flex items-center border border-(--line) px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-(--text) uppercase hover:bg-(--text)/5"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-(--line) p-2">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Volume Metrics */}
      <section className="border-y border-(--line) bg-(--surface)">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-(--line) sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, idx) => (
            <div key={idx} className="p-6 text-center">
              <div
                className="text-4xl font-medium"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] tracking-widest text-(--muted) uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practices" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-4xl font-medium text-(--text) sm:text-5xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((p, idx) => (
            <div key={p.id} className="border border-(--line) bg-(--surface)/60 p-8">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: accentText }} className="font-semibold">
                  {p.badge || `0${idx + 1}`}
                </span>
                <span className="text-(--muted)">{p.meta}</span>
              </div>
              <h3
                className="mt-4 text-3xl font-medium text-(--text)"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--muted)">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="firm" image />

      {/* Advisory Retainers */}
      <section id="mandates" className="border-y border-(--line) bg-(--surface) px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-4xl font-medium text-(--text)"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border p-8"
                style={{
                  borderColor: tier.highlighted ? accent : "var(--line)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div>
                  <h3
                    className="text-2xl font-medium text-(--text)"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {tier.name}
                  </h3>
                  <div className="mt-3 text-3xl font-light" style={{ color: accentText }}>
                    {tier.price} <span className="text-xs text-(--muted)">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-(--muted)">{tier.description}</p>
                  <ul className="mt-6 space-y-2 border-t border-(--line) pt-5 text-xs text-(--muted)">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accentText }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#briefing"
                  className="mt-8 block border min-h-11 py-3.5 text-center text-[11px] font-semibold tracking-[0.16em] uppercase"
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
      <footer id="briefing" className="mx-auto max-w-6xl px-6 py-16">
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
