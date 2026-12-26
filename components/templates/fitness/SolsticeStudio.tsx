"use client";

import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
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
  { label: "Classes", href: "#classes" },
  { label: "Sanctuary", href: "#space" },
  { label: "Passes", href: "#passes" },
];

export default function SolsticeStudio({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#B45309";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F6F1EA",
    surface: "#EFE7DB",
    text: "#2B2620",
    muted: "#5C5349",
    line: "#D8CDBD",
    accent,
    headingFont: "'Fraunces', serif",
    headingClass: "text-3xl font-medium sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#F6F1EA] text-[#2B2620]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <header className="relative z-40 border-b border-[#2B2620]/10 bg-[#F6F1EA]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-xl font-medium tracking-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-medium text-[#5C5349] md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-[#2B2620]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#passes"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Serene Editorial Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-medium"
              style={{ backgroundColor: `${accent}18`, color: accentText }}
            >
              {data.heroBadge}
            </span>
            <h1
              className="mt-5 text-4xl leading-[1.08] font-medium text-[#221D18] sm:text-6xl"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5C5349] sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#passes"
                className="inline-flex items-center gap-1.5 rounded-full px-6 min-h-11 py-3 text-xs font-semibold"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#classes"
                className="inline-flex items-center rounded-full border border-[#2B2620]/20 px-6 min-h-11 py-3 text-xs font-semibold"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={data.secondaryImage || data.heroImage}
              alt={data.businessName}
              className="h-80 w-full rounded-[40px] object-cover shadow-lg sm:h-[440px]"
            />
          </div>
        </div>
      </section>

      {/* Classes */}
      <section id="classes" className="bg-[#EBE2D5]/60 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-medium text-[#221D18] sm:text-4xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {data.offerings.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-3xl bg-[#FAF7F2] p-5 shadow-sm">
                <img
                  src={item.image || data.heroImage}
                  alt={item.title}
                  className="h-40 w-full rounded-2xl object-cover"
                />
                <div className="mt-4 text-[11px] font-semibold uppercase" style={{ color: "#3B4F43" }}>
                  {item.subtitle}
                </div>
                <h3
                  className="mt-1 text-lg font-medium text-[#221D18]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C5349]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StorySection data={data} theme={theme} id="space" />

      {/* Passes */}
      <section id="passes" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-medium text-[#221D18] sm:text-4xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-3xl border border-[#2B2620]/10 p-7"
              style={{
                backgroundColor: tier.highlighted ? "#3B4F43" : "#FAF7F2",
                color: tier.highlighted ? "#F6F1EA" : "#221D18",
              }}
            >
              <div>
                <h3
                  className="text-xl font-medium"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {tier.name}
                </h3>
                <div className="mt-3 text-3xl font-bold">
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
                href="#contact"
                className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-semibold"
                style={solid(accent)}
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
      <footer className="border-t border-[#2B2620]/10 px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-lg font-medium" style={{ fontFamily: "'Fraunces', serif" }}>
              {data.businessName}
            </div>
            <div className="text-xs text-[#5C5349]">{data.address} · {data.hours}</div>
          </div>
          <div className="text-xs text-[#5C5349]"><EmailLink email={data.email} /> · <PhoneLink phone={data.phone} /></div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
