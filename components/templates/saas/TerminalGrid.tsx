"use client";

import React from "react";
import { ArrowRight, Check, Terminal } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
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
  { label: "01.MODULES", href: "#modules" },
  { label: "02.SPECS", href: "#specs" },
  { label: "03.PRICING", href: "#pricing" },
  { label: "04.CONTACT", href: "#contact" },
];

const DARK: Palette = {
  bg: "#0A0C0B",
  surface: "#0D110F",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#262A28",
};

const LIGHT: Palette = {
  bg: "#F5F8F6",
  surface: "#E8EEEA",
  text: "#0C1410",
  muted: "#4C5B53",
  line: "#C8D4CC",
};

export default function TerminalGrid({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#10B981";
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
      {/* Blueprint Header */}
      <header className="relative z-40 border-b border-(--line) bg-(--bg)">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-sm font-bold">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
            <span>{data.logoText}</span>
            <span className="text-(--muted)">/v3</span>
          </div>
          <nav className="hidden items-center gap-6 font-mono text-xs text-(--muted) md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-(--text)">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-md border px-3.5 py-1.5 font-mono text-xs font-semibold transition hover:brightness-110"
              style={{ borderColor: accent, color: accentText }}
            >
              {data.primaryCta}
            </a>
            <ModeToggle {...mode} />
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Split Blueprint Hero with Live Code Panel */}
      <section className="mx-auto max-w-6xl border-x border-(--line) px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded border border-(--line) bg-(--text)/[0.03] px-3 py-1 font-mono text-[11px] text-(--muted)">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
              {data.heroBadge}
            </div>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight text-(--text) sm:text-6xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-md px-5 min-h-11 py-3 font-mono text-xs font-bold"
                style={solid(accent, "dark")}
              >
                {data.primaryCta}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#modules"
                className="inline-flex items-center gap-2 rounded-md border border-(--line) px-5 min-h-11 py-3 font-mono text-xs text-(--muted) hover:border-(--muted)"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-(--line) bg-(--surface) font-mono text-xs">
              <div className="flex items-center justify-between border-b border-(--line) px-4 py-2.5 text-[11px] text-(--muted)">
                <span className="flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" style={{ color: accentText }} />
                  client.ts
                </span>
                <span>STATUS: ONLINE</span>
              </div>
              <pre className="overflow-x-auto p-5 leading-relaxed text-(--muted)">
                <code>{`import { createClient } from "${data.logoText.toLowerCase()}";

const app = createClient({
  region: "global-edge",
  guardrails: true,
});

const res = await app.run({
  workflow: "${data.businessName.toLowerCase().replace(/\s+/g, "-")}",
  latencyTargetMs: 40,
});

console.log(res.status); // "200 OK"`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Telemetry Strip */}
      <section className="border-y border-(--line)">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-(--line) border-x border-(--line) sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, i) => (
            <div key={i} className="p-6">
              <div className="font-mono text-2xl font-bold sm:text-3xl" style={{ color: accentText }}>
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-(--muted) uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules Structural Grid */}
      <section id="modules" className="mx-auto max-w-6xl border-x border-(--line)">
        <div className="border-b border-(--line) p-8">
          <p className="font-mono text-xs uppercase" style={{ color: accentText }}>
            {"// "}{data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold text-(--text)"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-(--line) md:grid-cols-2 md:divide-x">
          {data.offerings.map((item, idx) => (
            <div key={item.id} className="p-8 transition hover:bg-(--text)/[0.02]">
              <div className="flex items-center justify-between font-mono text-xs">
                <span style={{ color: accentText }}>0{idx + 1}</span>
                <span className="text-(--muted)">{item.meta || item.badge}</span>
              </div>
              <h3
                className="mt-4 text-xl font-bold text-(--text)"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specs & Social Proof */}
      <section id="specs" className="border-y border-(--line) bg-(--surface)">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-(--line) border-x border-(--line) lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="p-8 lg:p-10">
            <p className="font-mono text-xs uppercase" style={{ color: accentText }}>
              {"// "}{data.aboutLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-(--text)"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-(--muted)">{data.aboutDescription}</p>
          </div>
          <div className="divide-y divide-(--line)">
            {data.testimonials.map((t) => (
              <div key={t.id} className="p-8">
                <p className="text-sm text-(--muted)">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-3 font-mono text-xs text-(--muted)">
                  — {t.author}, {t.role} {t.company ? `@ ${t.company}` : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl border-x border-(--line)">
        <div className="border-b border-(--line) p-8">
          <p className="font-mono text-xs uppercase" style={{ color: accentText }}>
            {"// "}{data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold text-(--text)"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-(--line) md:grid-cols-3 md:divide-x md:divide-y-0">
          {data.pricingTiers.map((tier) => (
            <div key={tier.id} className="flex flex-col justify-between p-8">
              <div>
                <div className="font-mono text-xs uppercase" style={{ color: tier.highlighted ? accentText : "var(--muted)" }}>
                  {tier.name}
                </div>
                <div className="mt-3 font-mono text-4xl font-bold text-(--text)">
                  {tier.price}
                  <span className="text-xs font-normal text-(--muted)">{tier.period}</span>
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
                className="mt-8 block rounded-md border min-h-11 py-3.5 text-center font-mono text-xs font-semibold transition"
                style={{
                  backgroundColor: tier.highlighted ? accent : "transparent",
                  borderColor: tier.highlighted ? accent : "var(--line)",
                  color: tier.highlighted ? "#0A0C0B" : "var(--text)",
                }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      <FaqSection data={data} theme={theme} />
      <ContactSection data={data} theme={theme} />

      {/* Footer */}
      <footer className="border-t border-(--line) px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="font-mono text-sm font-bold text-(--text)">{data.businessName}</div>
            <div className="mt-1 font-mono text-xs text-(--muted)">
              <EmailLink email={data.email} /> · <PhoneLink phone={data.phone} /> · {data.address}
            </div>
          </div>
          <div className="font-mono text-xs text-(--muted)">
            © {new Date().getFullYear()} {data.businessName}
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
