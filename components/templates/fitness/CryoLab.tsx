"use client";

import React from "react";
import { Activity, ArrowRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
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
  { label: "MODALITIES", href: "#modalities" },
  { label: "BIOMETRICS", href: "#telemetry" },
  { label: "ACCESS", href: "#access" },
];

const DARK: Palette = {
  bg: "#070D10",
  surface: "#0B1318",
  text: "#F1F5F9",
  muted: "#9FB0BF",
  line: "#1E2D36",
};

const LIGHT: Palette = {
  bg: "#F4F9FB",
  surface: "#E6F0F4",
  text: "#0A1A22",
  muted: "#475E6B",
  line: "#C6D8E0",
};

export default function CryoLab({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#38BDF8";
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
      {/* Telemetry Header */}
      <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-(--bg)/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider">
            <Activity className="h-4 w-4" style={{ color: accentText }} />
            {data.logoText}
          </div>
          <nav className="hidden items-center gap-7 font-mono text-xs text-(--muted) md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#access"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-md px-4 py-2 font-mono text-xs font-bold"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Futuristic Recovery Hero */}
      <section className="relative overflow-hidden px-6 py-20">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full opacity-20 blur-[130px]"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px]" style={{ color: accentText }}>
              {data.heroBadge}
            </div>
            <h1
              className="mt-6 text-4xl leading-[1.04] font-bold tracking-tight text-(--text) sm:text-6xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#access"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-mono text-xs font-bold"
                style={solid(accent, "dark")}
              >
                {data.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#modalities"
                className="inline-flex items-center rounded-lg border border-(--line) px-6 py-3.5 font-mono text-xs text-(--muted) hover:bg-(--text)/5"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-(--line) bg-(--surface) p-3">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-72 w-full rounded-xl object-cover"
              />
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {data.stats.map((s, i) => (
                  <div key={i} className="rounded-lg border border-(--line) bg-(--bg) p-3">
                    <div className="font-mono text-lg font-bold" style={{ color: accentText }}>
                      {s.value}
                    </div>
                    <div className="text-[11px] text-(--muted) uppercase">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modalities */}
      <section id="modalities" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {data.offerings.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl border border-(--line) bg-(--surface)/70 p-6 transition hover:border-cyan-400/40"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: accentText }}>PROTOCOL 0{idx + 1}</span>
                <span className="text-(--muted)">{item.meta || item.badge}</span>
              </div>
              <h3
                className="mt-3 text-xl font-bold text-(--text)"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="telemetry" image />

      {/* Access Passes */}
      <section id="access" className="border-y border-(--line) bg-(--surface) px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-(--text)"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border p-6"
                style={{
                  borderColor: tier.highlighted ? accent : "var(--line)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div>
                  <div className="font-mono text-xs uppercase" style={{ color: accentText }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 font-mono text-3xl font-bold text-(--text)">
                    {tier.price} <span className="text-xs font-normal text-(--muted)">{tier.period}</span>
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
                  className="mt-7 block rounded-lg min-h-11 py-3.5 text-center font-mono text-xs font-bold"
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
          <span><EmailLink email={data.email} /> · <PhoneLink phone={data.phone} /></span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
