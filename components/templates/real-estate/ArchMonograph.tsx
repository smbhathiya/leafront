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
  TemplateTheme,
  solid,
} from "../shared";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Studio", href: "#studio" },
  { label: "Inquire", href: "#contact" },
];

export default function ArchMonograph({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#292524";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FAF9F6",
    surface: "#F0EDE6",
    text: "#1C1917",
    muted: "#57534E",
    line: "#D6D3D1",
    accent,
    headingFont: "'Space Grotesk', sans-serif",
    headingClass: "text-3xl font-semibold sm:text-4xl",
    width: "max-w-6xl",
  };

  return (
    <div
      className="min-h-screen break-words bg-[#FAF9F6] text-[#1C1917]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Architectural Monograph Header */}
      <header className="relative z-40 border-b border-stone-300 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-base font-bold tracking-[0.18em] uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-xs font-medium text-stone-600 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-stone-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center px-4 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Split Blueprint Hero */}
      <section className="mx-auto max-w-6xl border-x border-stone-300">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-stone-300 p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-12">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-stone-600 uppercase">
                {data.heroBadge}
              </p>
              <h1
                className="mt-6 text-4xl leading-[1.06] font-semibold tracking-tight text-stone-950 sm:text-6xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-stone-600">
                {data.heroSubheadline}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 min-h-11 py-3 text-xs font-semibold"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#studio"
                className="inline-flex items-center border border-stone-400 px-6 min-h-11 py-3 text-xs font-semibold text-stone-900 hover:bg-stone-200/50"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full object-cover lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Projects Index */}
      <section id="projects" className="border-t border-stone-300">
        <div className="mx-auto max-w-6xl border-x border-stone-300">
          <div className="border-b border-stone-300 p-8">
            <p className="font-mono text-[11px] text-stone-600 uppercase">{data.offeringsLabel}</p>
            <h2
              className="mt-1 text-3xl font-semibold text-stone-950"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.offeringsHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-stone-300 md:grid-cols-2 md:divide-x">
            {data.offerings.map((item, idx) => (
              <div key={item.id} className="p-8">
                <div className="flex items-center justify-between font-mono text-[11px] text-stone-600">
                  <span>FIG. 0{idx + 1}</span>
                  <span>{item.price || item.meta}</span>
                </div>
                <img
                  src={item.image || data.secondaryImage}
                  alt={item.title}
                  className="mt-4 h-60 w-full object-cover"
                />
                <h3
                  className="mt-5 text-2xl font-semibold text-stone-950"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-stone-600">{item.subtitle} · {item.meta}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio & Metrics */}
      <section id="studio" className="border-y border-stone-300 bg-[#F0EDE6]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-stone-300 border-x border-stone-300 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="p-8 lg:col-span-6 lg:p-12">
            <p className="font-mono text-[11px] text-stone-600 uppercase">{data.aboutLabel}</p>
            <h2
              className="mt-2 text-3xl font-semibold text-stone-950"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">{data.aboutDescription}</p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-stone-300 lg:col-span-6">
            {data.stats.map((s, i) => (
              <div key={i} className="flex flex-col justify-center p-8">
                <div
                  className="text-3xl font-bold text-stone-950"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-stone-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="contact" className="mx-auto max-w-6xl border-x border-stone-300 px-8 py-14">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-3xl font-semibold text-stone-950"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-xs text-stone-600">{data.ctaSubheadline}</p>
          </div>
          <div className="font-mono text-xs text-stone-600 sm:text-right">
            <div className="font-semibold text-stone-950"><EmailLink email={data.email} /></div>
            <div><PhoneLink phone={data.phone} /></div>
            <div>{data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["hours"]} />
    </div>
  );
}
