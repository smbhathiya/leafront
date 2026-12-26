"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  ReviewsSection,
  SiteBase,
  TemplateTheme,
  readable,
} from "../shared";

const links = [
  { label: "Selected Work", href: "#archive" },
  { label: "Practice", href: "#practice" },
  { label: "Engagements", href: "#engagements" },
];

export default function GalleryMinimal({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#0F172A";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FFFFFF",
    surface: "#F8FAFC",
    text: "#0F172A",
    muted: "#475569",
    line: "#CBD5E1",
    accent,
    headingFont: "'Playfair Display', serif",
    headingClass: "text-3xl sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-white text-slate-900"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Quiet Museum Header */}
      <header className="relative z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-xl font-medium tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-8 text-xs text-slate-500 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-slate-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#inquire"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center text-xs font-semibold underline underline-offset-4"
              style={{ color: accentText }}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#inquire" }} />
          </div>
        </div>
      </header>

      {/* Gallery Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <p className="text-xs tracking-widest text-slate-600 uppercase">{data.heroBadge}</p>
        <h1
          className="mt-5 max-w-4xl text-5xl leading-[1.06] font-normal text-slate-950 sm:text-7xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {data.heroHeadline}
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
          {data.heroSubheadline}
        </p>

        <div className="mt-12 overflow-hidden bg-slate-100">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-80 w-full object-cover sm:h-[460px]"
          />
        </div>
      </section>

      {/* Full-Bleed Horizontal Project Strips */}
      <section id="archive" className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col-reverse gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            className="text-3xl font-normal text-slate-950"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
          <span className="text-xs text-slate-600 uppercase">{data.offeringsLabel}</span>
        </div>

        <div className="divide-y divide-slate-200">
          {data.offerings.map((proj, idx) => (
            <div
              key={proj.id}
              className="grid grid-cols-1 items-center gap-8 py-10 md:grid-cols-12"
            >
              <div className="text-xs text-slate-600 md:col-span-1">0{idx + 1}</div>
              <div className="md:col-span-5">
                <h3
                  className="text-3xl font-normal text-slate-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {proj.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{proj.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{proj.description}</p>
                {proj.meta && (
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                    {proj.meta} <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
              <div className="md:col-span-6">
                <img
                  src={proj.image || data.secondaryImage}
                  alt={proj.title}
                  className="h-60 w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice & Testimonials */}
      <section id="practice" className="border-y border-slate-200 bg-slate-50 px-6 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-widest text-slate-600 uppercase">{data.aboutLabel}</p>
            <h2
              className="mt-2 text-3xl text-slate-950"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{data.aboutDescription}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:col-span-7">
            {data.stats.map((s, i) => (
              <div key={i} className="border-t border-slate-300 pt-4">
                <div
                  className="text-4xl text-slate-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section id="engagements" className="mx-auto max-w-6xl px-6 py-20">
        <h2
          className="text-3xl text-slate-950 sm:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {data.pricingHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div key={tier.id} className="border-t-2 border-slate-900 pt-6">
              <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {tier.name}
              </div>
              <div
                className="mt-2 text-4xl text-slate-950"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {tier.price}
                <span className="text-xs text-slate-600"> {tier.period}</span>
              </div>
              <p className="mt-2 text-xs text-slate-600">{tier.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {tier.features.map((f, i) => (
                  <li key={i}>— {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="inquire" className="border-t border-slate-200 px-6 py-16">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-3xl text-slate-950"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-xs text-slate-500">{data.ctaSubheadline}</p>
          </div>
          <div className="text-xs text-slate-600 sm:text-right">
            <div className="font-semibold text-slate-950"><EmailLink email={data.email} /></div>
            <div>{data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["phone", "hours"]} />
    </div>
  );
}
