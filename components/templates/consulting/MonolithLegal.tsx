"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  PhoneLink,
  ReviewsSection,
  SiteBase,
  StorySection,
  TemplateTheme,
  solid,
} from "../shared";

const links = [
  { label: "Practices", href: "#pillars" },
  { label: "Counsel", href: "#ethos" },
  { label: "Offices", href: "#offices" },
];

export default function MonolithLegal({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#18181B";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FFFFFF",
    surface: "#F3F2EE",
    text: "#18181B",
    muted: "#52525B",
    line: "#C9C7C0",
    accent,
    headingFont: "'Instrument Serif', serif",
    headingClass: "text-4xl sm:text-5xl",
    width: "max-w-5xl",
  };

  return (
    <div
      className="min-h-screen break-words bg-[#F3F2EE] text-[#18181B]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Minimalist Legal Header */}
      <header className="relative z-40 border-b border-zinc-900/15 bg-[#F3F2EE]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-8 text-xs text-zinc-600 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-zinc-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#offices"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center border border-zinc-950 px-4 py-1.5 text-xs font-medium hover:bg-zinc-950 hover:text-white"
            >
              Inquire
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#offices" }} />
          </div>
        </div>
      </header>

      {/* Refined Swiss Editorial Hero */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs tracking-widest text-zinc-600 uppercase">{data.heroBadge}</p>
        <h1
          className="mt-5 max-w-4xl text-5xl leading-[1.03] text-zinc-950 sm:text-7xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {data.heroHeadline}
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-600">{data.heroSubheadline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#offices"
            className="inline-flex items-center gap-2 px-6 min-h-11 py-3 text-xs font-semibold"
            style={solid(accent)}
          >
            {data.primaryCta}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#pillars"
            className="inline-flex items-center border border-zinc-900/25 px-6 min-h-11 py-3 text-xs font-semibold text-zinc-900"
          >
            {data.secondaryCta}
          </a>
        </div>
      </section>

      {/* Numbered Practice Pillars */}
      <section id="pillars" className="border-y border-zinc-900/15 bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs tracking-widest text-zinc-600 uppercase">{data.offeringsLabel}</p>
          <h2
            className="mt-2 text-4xl text-zinc-950"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
          <div className="mt-12 divide-y divide-zinc-900/15 border-t border-zinc-900/15">
            {data.offerings.map((item, idx) => (
              <div key={item.id} className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12">
                <div className="font-mono text-xs text-zinc-600 md:col-span-2">0{idx + 1}</div>
                <div className="md:col-span-4">
                  <h3
                    className="text-2xl text-zinc-950"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {item.title}
                  </h3>
                  <div className="text-xs text-zinc-600">{item.subtitle}</div>
                </div>
                <div className="text-sm leading-relaxed text-zinc-600 md:col-span-6">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethos & Stats */}
      <section id="ethos" className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="border-t border-zinc-900/20 pt-4">
              <div
                className="text-4xl text-zinc-950"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-xs text-zinc-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="about" image />

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="offices" className="border-t border-zinc-900/15 bg-[#E7E5DF]/70 px-6 py-16">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-4xl text-zinc-950"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-xs text-zinc-600">{data.ctaSubheadline}</p>
          </div>
          <div className="text-xs text-zinc-700 sm:text-right">
            <div className="font-semibold text-zinc-950"><EmailLink email={data.email} /></div>
            <div><PhoneLink phone={data.phone} /></div>
            <div className="text-zinc-600">{data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["hours"]} />
    </div>
  );
}
