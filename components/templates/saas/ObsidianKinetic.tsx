"use client";

import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown, Sparkles, Terminal, Zap, Mail, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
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
  { label: "Platform", href: "#features" },
  { label: "Architecture", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const DARK: Palette = {
  bg: "#07080D",
  surface: "#0C0D14",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#23242F",
};

const LIGHT: Palette = {
  bg: "#F8F8FC",
  surface: "#EDEDF6",
  text: "#11121D",
  muted: "#53556B",
  line: "#D3D4E3",
};

export default function ObsidianKinetic({ data }: { data: BusinessData }) {
  const [openFaq, setOpenFaq] = useState<string | null>(data.faqs[0]?.id || null);
  const accent = data.accentColor || "#8B5CF6";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-(--bg) text-(--text)"
      style={{ fontFamily: "'Inter', sans-serif", ...themeVars(theme) }}
    >
      {/* Floating Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black"
              style={solid(accent)}
            >
              {data.logoText.slice(0, 1)}
            </span>
            <span
              className="text-sm font-bold tracking-wider uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.logoText}
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium text-(--muted) md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 transition hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition hover:opacity-90"
              style={solid(accent)}
            >
              {data.primaryCta}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Hero with Luminous Mesh & Floating Command UI */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: `radial-gradient(circle, ${accent}, #22D3EE)` }}
        />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--text)/[0.04] px-4 py-1.5 text-xs font-medium text-(--muted) backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accentText }} />
            {data.heroBadge}
          </div>

          <h1
            className="mx-auto max-w-4xl bg-gradient-to-b from-(--text) to-(--text) bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:leading-[1.08]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-(--muted) sm:text-lg">
            {data.heroSubheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold shadow-xl transition hover:brightness-110"
              style={{
                ...solid(accent),
                boxShadow: `0 10px 35px -10px ${accent}`,
              }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-(--text)/[0.04] px-6 py-3.5 text-sm font-semibold text-(--muted) backdrop-blur-md transition hover:border-(--muted)"
            >
              <Terminal className="h-4 w-4 text-(--muted)" />
              {data.secondaryCta}
            </a>
          </div>

          {/* Interactive Glass Product Frame */}
          <div className="mt-16 overflow-hidden rounded-2xl border border-(--line) bg-(--surface) p-2 shadow-2xl backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-xl border border-(--line) bg-(--surface)">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-64 w-full object-cover opacity-70 sm:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-(--bg) via-(--bg)/40 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">
                {data.stats.map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-(--line) bg-(--bg)/85 p-3.5 text-left backdrop-blur-md"
                  >
                    <div
                      className="text-xl font-bold text-(--text) sm:text-2xl"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-(--muted)">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Capabilities */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-(--text) sm:text-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          {data.offerings.map((item, idx) => {
            const spanClass = idx === 0 || idx === 3 ? "md:col-span-4" : "md:col-span-2";
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border border-(--line) bg-gradient-to-b from-(--text)/[0.05] to-(--text)/[0.01] p-6 transition hover:border-(--muted) ${spanClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase"
                    style={{ backgroundColor: `${accent}22`, color: accentText }}
                  >
                    {item.badge || "Feature"}
                  </span>
                  {item.meta && (
                    <span className="font-mono text-[11px] text-(--muted)">{item.meta}</span>
                  )}
                </div>

                <h3
                  className="mt-5 text-xl font-bold text-(--text)"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>

                {item.price && (
                  <div className="mt-4 font-mono text-sm font-semibold text-(--text)">{item.price}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* About / Architecture Highlight */}
      <section id="about" className="border-y border-(--line) bg-(--text)/[0.02] px-6 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs font-semibold uppercase" style={{ color: accentText }}>
              {data.aboutLabel}
            </span>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-(--text) sm:text-4xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-(--muted)">
              {data.aboutDescription}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {data.testimonials.map((t) => (
                <div key={t.id} className="rounded-xl border border-(--line) bg-(--surface) p-4">
                  <p className="text-sm leading-relaxed text-(--muted)">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-3 text-[11px] font-semibold text-(--text)">{t.author}</div>
                  <div className="text-[11px] text-(--muted)">
                    {t.role}{t.company ? ` · ${t.company}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-(--line) bg-(--surface) p-2">
            <img
              src={data.secondaryImage || data.heroImage}
              alt={data.aboutHeadline}
              className="h-80 w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-(--text) sm:text-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="relative flex flex-col justify-between rounded-2xl border p-7 transition"
              style={{
                borderColor: tier.highlighted ? accent : "var(--line)",
                background: tier.highlighted
                  ? `linear-gradient(180deg, ${accent}18 0%, var(--surface) 100%)`
                  : "color-mix(in srgb, var(--text) 8%, transparent)",
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-(--text)">{tier.name}</h3>
                  {tier.highlighted && (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={solid(accent)}
                    >
                      Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-(--text)">{tier.price}</span>
                  <span className="text-xs text-(--muted)">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs text-(--muted)">{tier.description}</p>

                <ul className="mt-6 space-y-2.5 border-t border-(--line) pt-5 text-xs text-(--muted)">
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
                className="mt-7 block w-full rounded-xl min-h-11 py-3.5 text-center text-xs font-semibold transition"
                style={tier.highlighted ? solid(accent) : { backgroundColor: "color-mix(in srgb, var(--text) 8%, transparent)", color: "var(--text)" }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-12">
        <h3 className="text-center text-2xl font-bold text-(--text)">Frequently Asked Questions</h3>
        <div className="mt-6 space-y-3">
          {data.faqs.map((faq) => {
            const open = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-(--line) bg-(--text)/[0.02] px-5 py-4"
              >
                <button
                  onClick={() => setOpenFaq(open ? null : faq.id)}
                  aria-expanded={open}
                  className="flex min-h-11 w-full items-center justify-between gap-4 text-left text-sm font-semibold text-(--text)"
                >
                  {faq.question}
                  <ChevronDown
                    className={`h-4 w-4 text-(--muted) transition ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && <p className="mt-3 text-sm leading-relaxed text-(--muted)">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA & Footer */}
      <footer id="contact" className="mx-auto max-w-6xl px-6 pt-12 pb-16">
        <div
          className="relative overflow-hidden rounded-3xl border border-(--line) p-10 text-center"
          style={{
            background: `linear-gradient(135deg, ${accent}25 0%, var(--surface) 60%)`,
          }}
        >
          <Zap className="mx-auto h-7 w-7" style={{ color: accentText }} />
          <h2
            className="mt-4 text-3xl font-bold text-(--text) sm:text-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.ctaHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-(--muted)">{data.ctaSubheadline}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-6 text-xs text-(--muted)">
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> <EmailLink email={data.email} /></span>
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> <PhoneLink phone={data.phone} /></span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {data.address}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-(--line) pt-6 text-xs text-(--muted) sm:flex-row">
          <span>© {new Date().getFullYear()} {data.businessName}. All rights reserved.</span>
          <span>{data.hours}</span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
