"use client";

import React from "react";
import { ArrowRight, Check, GraduationCap, Sparkles } from "lucide-react";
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
  themeVars,
  useMode,
} from "../shared";

const links = [
  { label: "Syllabus", href: "#syllabus" },
  { label: "Outcomes", href: "#outcomes" },
  { label: "Tuition", href: "#tuition" },
];

const DARK: Palette = {
  bg: "#0B0A1A",
  surface: "#100E24",
  text: "#EEF2FF",
  muted: "#B4B6DA",
  line: "#2A2748",
};

const LIGHT: Palette = {
  bg: "#F8F8FE",
  surface: "#EEEDFB",
  text: "#17143A",
  muted: "#55527A",
  line: "#D5D3EE",
};

export default function CohortAcademy({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#818CF8";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-5xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" style={{ color: accentText }} />
            <span
              className="text-base font-bold tracking-tight text-(--text)"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.businessName}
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
              href="#tuition"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-4 py-2 text-xs font-semibold text-zinc-950"
              style={{ backgroundColor: "#F59E0B" }}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Cohort Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-(--highlight)">
            <Sparkles className="h-3.5 w-3.5" />
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-(--text) sm:text-6xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-(--muted) sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <a
              href="#tuition"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-xs font-bold text-zinc-950 shadow-lg"
              style={{ backgroundColor: "#F59E0B" }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#syllabus"
              className="inline-flex items-center rounded-xl border border-(--line) bg-(--text)/[0.04] px-7 py-3.5 text-xs font-semibold text-(--text) hover:bg-(--text)/10"
            >
              {data.secondaryCta}
            </a>
          </div>

          {/* Outcomes Strip */}
          <div id="outcomes" className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.stats.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-(--line) bg-(--surface)/80 p-5">
                <div className="text-2xl font-extrabold text-(--text) sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs text-(--muted)">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Syllabus */}
      <section id="syllabus" className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 space-y-4">
          {data.offerings.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-(--line) bg-(--surface)/60 p-6 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5 text-xs">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-semibold text-(--text)"
                    style={{ backgroundColor: `${accent}33`, color: accentText }}
                  >
                    {mod.badge}
                  </span>
                  <span className="text-(--muted)">{mod.subtitle}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-(--text)">{mod.title}</h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-(--muted)">
                  {mod.description}
                </p>
              </div>
              {mod.meta && (
                <span className="shrink-0 rounded-full border border-(--line) px-3 py-1 text-[11px] font-medium text-(--highlight)">
                  {mod.meta}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="about" image />

      {/* Tuition */}
      <section id="tuition" className="border-y border-(--line) bg-(--surface) px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
              {data.pricingLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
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
                  borderColor: tier.highlighted ? "#F59E0B" : "var(--line)",
                  backgroundColor: tier.highlighted ? "var(--surface)" : "var(--bg)",
                }}
              >
                <div>
                  <h3 className="text-lg font-bold text-(--text)">{tier.name}</h3>
                  <div className="mt-3 text-4xl font-extrabold text-(--text)">
                    {tier.price} <span className="text-xs font-normal text-(--muted)">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-(--muted)">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-(--text)">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-(--highlight)" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#contact"
                  className="mt-7 block rounded-xl min-h-11 py-3.5 text-center text-xs font-bold"
                  style={{
                    backgroundColor: tier.highlighted ? "#F59E0B" : "color-mix(in srgb, var(--text) 8%, transparent)",
                    color: tier.highlighted ? "#0B0A1A" : "var(--text)",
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
      <ContactSection data={data} theme={{ ...theme, accent: "#F59E0B" }} />

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-6 py-14 text-xs text-(--muted)">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span>© {new Date().getFullYear()} {data.businessName} · {data.address}</span>
          <span><EmailLink email={data.email} /></span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
