"use client";

import React from "react";
import { ArrowUpRight, Calendar, Check, Sparkles } from "lucide-react";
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
  { label: "Highlights", href: "#tracks" },
  { label: "Experience", href: "#venue" },
  { label: "Passes", href: "#passes" },
];

const DARK: Palette = {
  bg: "#080912",
  surface: "#0F1120",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#34374F",
};

const LIGHT: Palette = {
  bg: "#F8F7FD",
  surface: "#ECEAF8",
  text: "#11122A",
  muted: "#53546F",
  line: "#CFCDE6",
};

export default function HorizonSummit({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#E879F9";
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
      {/* Conference Header */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-lg font-extrabold tracking-wider uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-bold tracking-wider text-(--muted) uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#passes"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-extrabold uppercase"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Electric Stage Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: `radial-gradient(circle, ${accent}, #6366F1)` }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--text)/[0.05] px-4 py-1.5 text-xs font-semibold text-(--muted)">
            <Calendar className="h-3.5 w-3.5" style={{ color: accentText }} />
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 leading-[0.98] font-extrabold tracking-tight text-(--text) uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-(--muted) sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <a
              href="#passes"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-extrabold uppercase"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#tracks"
              className="inline-flex items-center rounded-full border border-(--line) px-7 py-3.5 text-xs font-bold text-(--text) uppercase hover:bg-(--text)/10"
            >
              {data.secondaryCta}
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.stats.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-(--line) bg-(--surface)/80 p-5">
                <div
                  className="text-xl font-extrabold lg:text-3xl"
                  style={{ fontFamily: "'Syne', sans-serif", color: accentText }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-(--muted)">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks / Experiences */}
      <section id="tracks" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-xl font-extrabold uppercase sm:text-4xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-3xl border border-(--line) bg-(--surface)/70">
              <img
                src={item.image || data.heroImage}
                alt={item.title}
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 font-bold uppercase" style={{ color: accentText }}>
                    <Sparkles className="h-3.5 w-3.5" /> {item.badge}
                  </span>
                  <span className="font-bold text-(--text)">{item.price}</span>
                </div>
                <h3
                  className="mt-2 text-lg font-bold lg:text-2xl text-(--text)"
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

      <StorySection data={data} theme={theme} id="venue" image />

      {/* Tickets / Passes */}
      <section id="passes" className="border-y border-(--line) bg-(--surface) px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-center text-xl font-extrabold uppercase sm:text-4xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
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
                  <div className="text-xs font-extrabold uppercase" style={{ color: accentText }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 text-2xl font-extrabold lg:text-3xl text-(--text)" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {tier.price} <span className="text-xs font-normal text-(--muted)">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-(--muted)">{tier.description}</p>
                  <ul className="mt-6 space-y-2 text-sm text-(--muted)">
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
                  className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-extrabold uppercase"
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
      <footer className="mx-auto max-w-6xl px-6 py-14 text-xs text-(--muted)">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span className="font-bold text-(--text)">{data.businessName} · {data.address}</span>
          <span><EmailLink email={data.email} /> · <PhoneLink phone={data.phone} /></span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
