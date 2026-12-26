"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
  EmailLink,
  FaqSection,
  MobileMenu,
  ReviewsSection,
  SiteBase,
  StorySection,
  TemplateTheme,
  readable,
  solid,
} from "../shared";

const links = [
  { label: "Modules", href: "#modules" },
  { label: "Results", href: "#results" },
  { label: "Enroll", href: "#enroll" },
];

export default function MakerWorkshop({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#2563EB";
  const theme: TemplateTheme = {
    look: "bold",
    bg: "#FFFFFF",
    surface: "#F8FAFC",
    text: "#0F172A",
    muted: "#475569",
    line: "#0F172A",
    accent,
    headingFont: "'Space Grotesk', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-white text-slate-950"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Neo-Swiss Crisp Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-lg font-bold tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-600 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-slate-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#enroll"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-lg px-4 py-2 text-xs font-bold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Crisp Energetic Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
          {data.heroBadge}
        </div>
        <h1
          className="mt-5 max-w-4xl text-5xl leading-[1.03] font-bold tracking-tight text-slate-950 sm:text-7xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.heroHeadline}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
          {data.heroSubheadline}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#enroll"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold"
            style={solid(accent)}
          >
            {data.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#modules"
            className="inline-flex items-center rounded-xl border border-slate-300 px-6 py-3.5 text-xs font-bold text-slate-800"
          >
            {data.secondaryCta}
          </a>
        </div>

        <div id="results" className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="rounded-2xl bg-slate-100 p-5">
              <div
                className="text-3xl font-bold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: accentText }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="border-y border-slate-200 bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-slate-950 sm:text-4xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.offerings.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-bold"
                    style={solid(accent)}
                  >
                    {item.badge}
                  </span>
                  <span className="font-medium text-slate-500">{item.meta}</span>
                </div>
                <h3
                  className="mt-4 text-xl font-bold text-slate-950"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StorySection data={data} theme={theme} id="about" image />

      {/* Enrollment */}
      <section id="enroll" className="mx-auto max-w-6xl px-6 py-20">
        <h2
          className="text-3xl font-bold text-slate-950 sm:text-4xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.pricingHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-2xl border-2 p-7"
              style={{
                borderColor: tier.highlighted ? accent : "#E2E8F0",
              }}
            >
              <div>
                <h3 className="text-lg font-bold">{tier.name}</h3>
                <div className="mt-3 text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {tier.price} <span className="text-xs font-normal text-slate-500">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs text-slate-600">{tier.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-7 block rounded-xl min-h-11 py-3.5 text-center text-xs font-bold"
                style={tier.highlighted ? solid(accent) : { backgroundColor: "#0F172A", color: "#FFFFFF" }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />
      <ContactSection data={data} theme={theme} />

      {/* Footer */}
      <footer className="border-t border-slate-200 px-6 py-12 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row">
          <span className="font-bold text-slate-900">{data.businessName}</span>
          <span><EmailLink email={data.email} /> · {data.address}</span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
