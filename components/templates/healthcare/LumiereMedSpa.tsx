"use client";

import React from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  PhoneLink,
  SiteBase,
  StorySection,
  TemplateTheme,
  readable,
  solid,
} from "../shared";

const links = [
  { label: "Treatments", href: "#rituals" },
  { label: "Ethos", href: "#ethos" },
  { label: "Club", href: "#memberships" },
];

export default function LumiereMedSpa({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#9A6B5C";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FAF6F2",
    surface: "#F1E8DF",
    text: "#2E2522",
    muted: "#655751",
    line: "#DCCFC4",
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#FAF6F2] text-[#2E2522]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Editorial Header */}
      <header className="relative z-40 border-b border-[#2E2522]/10 bg-[#FAF6F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-[0.18em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-xs tracking-wider text-[#2E2522]/70 uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-[#2E2522]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#reserve"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-medium"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#reserve" }} />
          </div>
        </div>
      </header>

      {/* Warm Aesthetic Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.22em] uppercase" style={{ color: accentText }}>
            {data.heroBadge}
          </p>
          <h1
            className="mt-4 text-5xl leading-[1.04] font-medium text-[#241C19] sm:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#655751]">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex justify-center gap-3.5">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 rounded-full px-7 min-h-11 py-3 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#rituals"
              className="inline-flex items-center rounded-full border border-[#2E2522]/20 px-7 min-h-11 py-3 text-xs font-semibold text-[#2E2522]"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-80 w-full rounded-3xl object-cover md:col-span-8 md:h-[400px]"
          />
          <div className="flex flex-col justify-between rounded-3xl bg-[#F1E8DF] p-7 md:col-span-4">
            <Sparkles className="h-6 w-6" style={{ color: accent }} />
            <div>
              <p
                className="text-2xl leading-snug italic text-[#241C19]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                &ldquo;{data.testimonials[0]?.quote}&rdquo;
              </p>
              <div className="mt-4 text-xs font-semibold text-[#655751]">
                — {data.testimonials[0]?.author}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Treatments Menu */}
      <section id="rituals" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs tracking-[0.22em] uppercase" style={{ color: accentText }}>
              {data.offeringsLabel}
            </p>
            <h2
              className="mt-2 text-4xl font-medium text-[#241C19] sm:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.offeringsHeadline}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#2E2522]/10">
            {data.offerings.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div className="max-w-xl">
                  <div className="text-[11px] font-medium tracking-widest uppercase" style={{ color: accentText }}>
                    {item.subtitle || item.badge}
                  </div>
                  <h3
                    className="mt-1 text-2xl font-medium text-[#241C19]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#655751]">{item.description}</p>
                </div>
                <div className="text-right">
                  <div
                    className="text-2xl font-medium"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: accentText }}
                  >
                    {item.price}
                  </div>
                  <div className="text-[11px] text-[#6F6059]">{item.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StorySection data={data} theme={theme} id="ethos" image />

      {/* Memberships */}
      <section id="memberships" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] uppercase" style={{ color: accentText }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-[#241C19]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-3xl border border-[#2E2522]/10 p-8"
              style={{ backgroundColor: tier.highlighted ? "#2E2522" : "#F1E8DF", color: tier.highlighted ? "#FAF6F2" : "#2E2522" }}
            >
              <div>
                <h3
                  className="text-2xl font-medium"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {tier.name}
                </h3>
                <div className="mt-3 text-3xl font-semibold">
                  {tier.price} <span className="text-xs font-normal opacity-70">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs opacity-80">{tier.description}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#reserve"
                className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-semibold"
                style={solid(accent)}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="reserve" className="border-t border-[#2E2522]/10 bg-[#F1E8DF]/60 px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-3xl font-medium text-[#241C19]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-xs text-[#655751]">{data.address} · {data.hours}</p>
          </div>
          <div className="text-xs text-[#2E2522] sm:text-right">
            <div className="font-semibold"><EmailLink email={data.email} /></div>
            <div><PhoneLink phone={data.phone} /></div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
