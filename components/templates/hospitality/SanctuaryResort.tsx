"use client";

import React from "react";
import { ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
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
  readable,
  solid,
} from "../shared";

const links = [
  { label: "Suites", href: "#suites" },
  { label: "Sanctuary", href: "#sanctuary" },
  { label: "Packages", href: "#stays" },
];

export default function SanctuaryResort({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#9C6644";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#F8F5F0",
    surface: "#EDE6DC",
    text: "#2B211A",
    muted: "#5F4F44",
    line: "#D6CABB",
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#F8F5F0] text-[#2B211A]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Boutique Header */}
      <header className="sticky top-0 z-40 border-b border-[#2B211A]/10 bg-[#F8F5F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-2xl tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-xs tracking-wider text-[#5F4F44] uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-[#2B211A]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#stays"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#footer" }} />
          </div>
        </div>
      </header>

      {/* Full-Bleed Resort Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pt-10 pb-20">
        <div className="relative overflow-hidden rounded-[32px]">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-[460px] w-full object-cover sm:h-[540px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1712]/90 via-[#1F1712]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#E6D5C3] uppercase">
              {data.heroBadge}
            </p>
            <h1
              className="mt-3 max-w-3xl text-4xl leading-[1.05] font-medium text-white sm:text-6xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-[#F8F5F0]/80">{data.heroSubheadline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#stays"
                className="inline-flex items-center gap-2 rounded-full px-7 min-h-11 py-3 text-xs font-semibold"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#suites"
                className="inline-flex items-center rounded-full border border-white/40 px-7 min-h-11 py-3 text-xs font-semibold text-white backdrop-blur-sm hover:bg-white/10"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Suites & Experiences */}
      <section id="suites" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-4xl font-medium text-[#2B211A] sm:text-5xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.offerings.map((suite) => (
            <div
              key={suite.id}
              className="overflow-hidden rounded-3xl border border-[#2B211A]/10 bg-white"
            >
              <img
                src={suite.image || data.secondaryImage}
                alt={suite.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase" style={{ color: accentText }}>
                      {suite.subtitle}
                    </div>
                    <h3
                      className="mt-1 text-2xl font-medium text-[#2B211A]"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {suite.title}
                    </h3>
                  </div>
                  <div
                    className="text-xl font-semibold"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
                  >
                    {suite.price}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#5F4F44]">{suite.description}</p>
                {suite.meta && (
                  <div className="mt-4 border-t border-[#2B211A]/10 pt-3 text-[11px] text-[#7D6B5D]">
                    {suite.meta}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="sanctuary" />

      {/* Seasonal Stays */}
      <section id="stays" className="bg-[#EDE6DC]/80 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-center text-4xl font-medium text-[#2B211A]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-3xl border border-[#2B211A]/10 p-7"
                style={{
                  backgroundColor: tier.highlighted ? "#2B211A" : "#FFFFFF",
                  color: tier.highlighted ? "#F8F5F0" : "#2B211A",
                }}
              >
                <div>
                  <h3 className="text-2xl font-medium" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {tier.name}
                  </h3>
                  <div className="mt-3 text-3xl font-semibold">
                    {tier.price} <span className="text-xs font-normal opacity-70">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs opacity-80">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#footer"
                  className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-semibold"
                  style={solid(accent)}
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

      {/* Footer */}
      <footer id="footer" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-3xl font-medium text-[#2B211A]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-1 text-xs text-[#5F4F44]">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-sm text-[#5F4F44] sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
            <div className="flex items-center gap-1.5 sm:justify-end"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> <PhoneLink phone={data.phone} /> · <EmailLink email={data.email} /></div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["hours"]} />
    </div>
  );
}
