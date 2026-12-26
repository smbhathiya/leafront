"use client";

import React from "react";
import { ArrowUpRight, Check, Clock, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  PhoneLink,
  ReviewsSection,
  SiteBase,
  TemplateTheme,
  readable,
  solid,
} from "../shared";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Craft", href: "#story" },
  { label: "Gatherings", href: "#packages" },
  { label: "Visit Us", href: "#visit" },
];

export default function MatchaClay({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C2593F";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F7F3EB",
    surface: "#EDE5D8",
    text: "#2B2621",
    muted: "#5E564D",
    line: "#D9CFBF",
    accent,
    headingFont: "'Fraunces', serif",
    headingClass: "text-3xl font-semibold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#F7F3EB] text-[#2B2621]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Soft Organic Header */}
      <header className="sticky top-0 z-40 border-b border-[#2B2621]/10 bg-[#F7F3EB]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-xl font-semibold tracking-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-medium text-[#2B2621]/70 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-[#2B2621]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#visit"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-semibold transition hover:opacity-90"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#visit" }} />
          </div>
        </div>
      </header>

      {/* Warm Organic Hero with Arched Photo */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-medium"
            style={{ backgroundColor: `${accent}18`, color: accentText }}
          >
            {data.heroBadge}
          </span>
          <h1
            className="mt-5 text-4xl leading-[1.08] font-semibold text-[#231F1B] sm:text-6xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#5C5349] sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex items-center gap-1.5 rounded-full px-6 min-h-11 py-3 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#story"
              className="inline-flex items-center rounded-full border border-[#2B2621]/20 px-6 min-h-11 py-3 text-xs font-semibold text-[#2B2621] hover:bg-[#2B2621]/5"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-t-[180px] rounded-b-[28px] border-4 border-[#EDE5D8] shadow-xl">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-[380px] w-full object-cover sm:h-[460px]"
            />
          </div>
        </div>
      </section>

      {/* Menu Cards */}
      <section id="menu" className="bg-[#EDE5D8]/60 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
                {data.offeringsLabel}
              </p>
              <h2
                className="mt-1 text-3xl font-semibold text-[#231F1B] sm:text-4xl"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {data.offeringsHeadline}
              </h2>
            </div>
            <p className="text-xs text-[#5C5349]">{data.hours}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.offerings.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl bg-[#FBF9F5] shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={item.image || data.secondaryImage}
                  alt={item.title}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold uppercase" style={{ color: "#3F5E4D" }}>
                      {item.badge || item.subtitle}
                    </span>
                    <span className="font-bold text-[#231F1B]">{item.price}</span>
                  </div>
                  <h3
                    className="mt-2 text-lg font-semibold text-[#231F1B]"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5349]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Warm Stats */}
      <section id="story" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={data.secondaryImage || data.heroImage}
              alt={data.aboutHeadline}
              className="h-80 w-full rounded-3xl object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-[#3F5E4D] uppercase">
              {data.aboutLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-semibold text-[#231F1B] sm:text-4xl"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5349]">{data.aboutDescription}</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {data.stats.map((s, idx) => (
                <div key={idx} className="rounded-2xl bg-[#EDE5D8]/70 p-4">
                  <div
                    className="text-2xl font-semibold"
                    style={{ fontFamily: "'Fraunces', serif", color: accentText }}
                  >
                    {s.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#5C5349]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages / Tasting */}
      <section id="packages" className="bg-[#3F5E4D] px-6 py-20 text-[#F7F3EB]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest text-[#D8E2DC] uppercase">
              {data.pricingLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-semibold sm:text-4xl"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {data.pricingHeadline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl p-7 ${
                  tier.highlighted
                    ? "bg-[#F7F3EB] text-[#231F1B]"
                    : "border border-white/15 bg-white/5 text-[#F7F3EB]"
                }`}
              >
                <div>
                  <h3
                    className="text-xl font-semibold"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {tier.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-bold">{tier.price}</span>
                    <span className="text-xs opacity-85">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs opacity-90">{tier.description}</p>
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
                  href="#visit"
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
      <footer id="visit" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2
              className="text-3xl font-semibold text-[#231F1B]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-sm text-[#5C5349]">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-2 text-sm text-[#4A423A]">
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" style={{ color: accent }} /> {data.address}</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4" style={{ color: accent }} /> <PhoneLink phone={data.phone} /></div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4" style={{ color: accent }} /> {data.hours}</div>
          </div>
        </div>
        <div className="mt-10 border-t border-[#2B2621]/10 pt-6 text-xs text-[#5C5349]">
          © {new Date().getFullYear()} {data.businessName} · <EmailLink email={data.email} />
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
