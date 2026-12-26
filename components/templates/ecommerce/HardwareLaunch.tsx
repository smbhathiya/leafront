"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
  EmailLink,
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
  { label: "HARDWARE", href: "#lineup" },
  { label: "SPECS", href: "#engineering" },
  { label: "EDITIONS", href: "#editions" },
];

const DARK: Palette = {
  bg: "#060608",
  surface: "#0E0E12",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#2A2A31",
};

const LIGHT: Palette = {
  bg: "#F6F6F7",
  surface: "#ECECEE",
  text: "#101014",
  muted: "#54545C",
  line: "#D3D3D8",
};

export default function HardwareLaunch({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#F97316";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "technical",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Space Grotesk', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Industrial Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="font-mono text-sm font-bold tracking-[0.2em] uppercase"
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 font-mono text-xs text-(--muted) md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#editions"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-4 py-1.5 font-mono text-xs font-bold uppercase"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Industrial Matte Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24">
        <div className="text-center">
          <span
            className="inline-block rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase"
            style={{ borderColor: `${accent}66`, color: accentText }}
          >
            {data.heroBadge}
          </span>
          <h1
            className="mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight text-(--text) sm:text-7xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-(--muted) sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a
              href="#lineup"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-xs font-bold uppercase"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#engineering"
              className="inline-flex items-center rounded-full border border-(--line) px-7 py-3.5 font-mono text-xs text-(--muted) uppercase hover:bg-(--text)/5"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-3xl border border-(--line) bg-(--surface) p-3">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-80 w-full rounded-2xl object-cover sm:h-[460px]"
          />
        </div>

        {/* Spec Strip */}
        <div id="engineering" className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="rounded-2xl border border-(--line) bg-(--surface) p-5">
              <div className="font-mono text-2xl font-bold" style={{ color: accentText }}>
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-(--muted) uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Hardware Lineup */}
      <section id="lineup" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-(--text) sm:text-5xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl border border-(--line) bg-(--surface)"
            >
              <img
                src={item.image || data.secondaryImage}
                alt={item.title}
                className="h-60 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span style={{ color: accentText }}>{item.badge || item.subtitle}</span>
                  <span className="font-bold text-(--text)">{item.price}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-(--text)"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="about" />

      {/* Editions */}
      <section id="editions" className="border-y border-(--line) bg-(--surface) px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-(--text) sm:text-4xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-3xl border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "var(--line)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div>
                  <div className="font-mono text-xs uppercase" style={{ color: accentText }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 font-mono text-4xl font-bold text-(--text)">
                    {tier.price}
                    <span className="text-xs font-normal text-(--muted)"> {tier.period}</span>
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
                  href="#contact"
                  className="mt-7 block rounded-full min-h-11 py-3.5 text-center font-mono text-xs font-bold uppercase"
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
      <ContactSection data={data} theme={theme} />

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-6 py-14 font-mono text-xs text-(--muted)">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span>{data.businessName} · {data.address}</span>
          <span><EmailLink email={data.email} /></span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
