"use client";

import React from "react";
import { ArrowRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  ModeToggle,
  Palette,
  PhoneLink,
  SiteBase,
  TemplateTheme,
  readable,
  solid,
  themeVars,
  useMode,
} from "../shared";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Tasting", href: "#experiences" },
  { label: "Reserve", href: "#reserve" },
];

const DARK: Palette = {
  bg: "#0D0B0A",
  surface: "#14100E",
  text: "#F5EFE6",
  muted: "#B8AFA4",
  line: "#2E2824",
};

const LIGHT: Palette = {
  bg: "#F8F4EC",
  surface: "#EEE7DA",
  text: "#1D1713",
  muted: "#645A50",
  line: "#D8CDBC",
};

export default function NoirTasting({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#D4AF37";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "editorial",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-5xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Minimalist Fine-Dining Nav */}
      <header className="relative z-40 border-b border-(--line) bg-(--bg)/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-[11px] tracking-[0.18em] text-(--muted) uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#reserve"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center border px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition hover:bg-(--text) hover:text-(--bg)"
              style={{ borderColor: accent, color: accentText }}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#reserve" }} />
          </div>
        </div>
      </header>

      {/* Asymmetrical Split Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p
            className="text-[11px] font-medium tracking-[0.25em] uppercase"
            style={{ color: accentText }}
          >
            {data.heroBadge}
          </p>
          <h1
            className="mt-5 text-5xl leading-[1.04] font-medium text-(--text) sm:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-(--muted)">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition hover:brightness-110"
              style={solid(accent, "dark")}
            >
              {data.primaryCta}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#menu"
              className="inline-flex min-h-11 items-center border-b border-(--line) text-xs tracking-[0.16em] text-(--muted) uppercase hover:border-(--muted) hover:text-(--text)"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden border border-(--line) p-2.5">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
            <div className="absolute right-6 bottom-6 border border-(--line) bg-(--bg)/85 px-4 py-3 backdrop-blur-md">
              <div className="text-[11px] tracking-[0.2em] text-(--muted) uppercase">
                Evening Service
              </div>
              <div className="mt-0.5 text-xs text-(--text)">{data.hours}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheric Numbers Strip */}
      <section className="border-y border-(--line) bg-(--surface) px-6 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 sm:grid-cols-4">
          {data.stats.map((s, i) => (
            <div key={i} className="text-center">
              <div
                className="text-4xl font-medium"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] tracking-[0.18em] text-(--muted) uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Menu with Hairline Course Dividers */}
      <section id="menu" className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: accentText }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-(--text) sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="mt-14 divide-y divide-(--line) border-y border-(--line)">
          {data.offerings.map((dish) => (
            <div
              key={dish.id}
              className="grid grid-cols-1 items-center gap-6 py-7 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <img
                  src={dish.image || data.secondaryImage}
                  alt={dish.title}
                  className="h-28 w-full object-cover opacity-90"
                />
              </div>
              <div className="md:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] tracking-[0.2em] text-(--muted) uppercase">
                    {dish.subtitle || dish.badge}
                  </span>
                  {dish.meta && (
                    <span className="text-[11px] italic" style={{ color: accentText }}>
                      · {dish.meta}
                    </span>
                  )}
                </div>
                <h3
                  className="mt-1 text-2xl font-medium text-(--text)"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {dish.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-(--muted)">
                  {dish.description}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <span
                  className="text-2xl font-medium"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
                >
                  {dish.price || "Market"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy & Press */}
      <section id="philosophy" className="border-y border-(--line) bg-(--surface) px-6 py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <img
            src={data.secondaryImage || data.heroImage}
            alt={data.aboutHeadline}
            className="h-96 w-full object-cover"
          />
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: accentText }}>
              {data.aboutLabel}
            </p>
            <h2
              className="mt-3 text-4xl font-medium text-(--text)"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-(--muted)">
              {data.aboutDescription}
            </p>
            <div className="mt-8 space-y-5 border-t border-(--line) pt-6">
              {data.testimonials.map((t) => (
                <blockquote key={t.id}>
                  <p
                    className="text-xl italic text-(--text)"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-1 text-[11px] tracking-widest text-(--muted) uppercase">
                    — {t.author}, {t.company || t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tasting Experiences */}
      <section id="experiences" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: accentText }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-(--text) sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between border p-8"
              style={{
                borderColor: tier.highlighted ? accent : "var(--line)",
                backgroundColor: tier.highlighted ? "var(--surface)" : "transparent",
              }}
            >
              <div>
                <h3
                  className="text-2xl font-medium text-(--text)"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {tier.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-light" style={{ color: accentText }}>
                    {tier.price}
                  </span>
                  <span className="text-xs text-(--muted)">{tier.period}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-(--muted)">
                  {tier.description}
                </p>
                <ul className="mt-6 space-y-2 border-t border-(--line) pt-5 text-xs text-(--muted)">
                  {tier.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Sparkles className="h-3 w-3 shrink-0" style={{ color: accentText }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#reserve"
                className="mt-8 block border min-h-11 py-3.5 text-center text-[11px] font-semibold tracking-[0.18em] uppercase transition"
                style={{
                  backgroundColor: tier.highlighted ? accent : "transparent",
                  borderColor: accent,
                  color: tier.highlighted ? solid(accent, "dark").color : accentText,
                }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      <FaqSection data={data} theme={theme} />

      {/* Footer / Reservations */}
      <footer id="reserve" className="border-t border-(--line) bg-(--surface) px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2
            className="text-4xl font-medium text-(--text) sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.ctaHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-(--muted)">
            {data.ctaSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-(--muted)">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" style={{ color: accentText }} /> {data.address}</span>
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" style={{ color: accentText }} /> <PhoneLink phone={data.phone} /></span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" style={{ color: accentText }} /> {data.hours}</span>
          </div>
          <div className="mt-10 border-t border-(--line) pt-6 text-[11px] text-(--muted)">
            © {new Date().getFullYear()} {data.businessName} · <EmailLink email={data.email} />
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
