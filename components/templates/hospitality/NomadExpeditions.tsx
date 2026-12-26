"use client";

import React from "react";
import { ArrowRight, Check, Compass, MapPin } from "lucide-react";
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
  { label: "Itineraries", href: "#itineraries" },
  { label: "Ethos", href: "#ethos" },
  { label: "Departures", href: "#departures" },
];

const DARK: Palette = {
  bg: "#0E1614",
  surface: "#131F1C",
  text: "#ECFDF5",
  muted: "#A7C4BA",
  line: "#24352F",
};

const LIGHT: Palette = {
  bg: "#F4F7F3",
  surface: "#E5ECE4",
  text: "#14241E",
  muted: "#4A5F55",
  line: "#C7D4CA",
};

export default function NomadExpeditions({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#F59E0B";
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
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5" style={{ color: accentText }} />
            <span
              className="text-base font-bold tracking-wider uppercase"
              style={{ fontFamily: "'Outfit', sans-serif" }}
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
              href="#departures"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-bold"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Earth & Ocean Adventure Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
            style={{ backgroundColor: `${accent}20`, color: accentText }}
          >
            {data.heroBadge}
          </span>
          <h1
            className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-(--text) sm:text-6xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-(--muted) sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#itineraries"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-(--line) px-7 py-3.5 text-xs font-semibold text-(--text) hover:bg-(--text)/10"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-(--line) bg-(--surface) p-2.5">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full rounded-2xl object-cover sm:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Itineraries */}
      <section id="itineraries" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((trip) => (
            <div
              key={trip.id}
              className="overflow-hidden rounded-3xl border border-(--line) bg-(--surface)/80"
            >
              <img
                src={trip.image || data.secondaryImage}
                alt={trip.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase" style={{ color: accentText }}>
                    {trip.badge} · {trip.meta}
                  </span>
                  <span className="font-bold text-(--text)">{trip.price}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-(--text)"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {trip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">
                  {trip.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="ethos" />

      {/* Departures / Packages */}
      <section id="departures" className="border-y border-(--line) bg-(--surface) px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-(--text) sm:text-4xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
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
                  <h3 className="text-lg font-bold text-(--text)">{tier.name}</h3>
                  <div className="mt-3 text-3xl font-bold" style={{ color: accentText }}>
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
                  className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-bold"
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
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <span className="flex items-center gap-1.5 font-semibold text-(--text)">
            <MapPin className="h-3.5 w-3.5" style={{ color: accentText }} /> {data.address}
          </span>
          <span><EmailLink email={data.email} /> · <PhoneLink phone={data.phone} /></span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
