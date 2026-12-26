"use client";

import React from "react";
import { ArrowRight, Check, HeartPulse, ShieldCheck, Clock, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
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
  { label: "Specialties", href: "#treatments" },
  { label: "Our Care", href: "#approach" },
  { label: "Memberships", href: "#plans" },
  { label: "Visit", href: "#book" },
];

export default function SereneClinical({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#0F766E";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F6FAF9",
    surface: "#E6F2F0",
    text: "#132A28",
    muted: "#41605C",
    line: "#C5DAD6",
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#F6FAF9] text-[#132A28]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-teal-900/10 bg-[#F6FAF9]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={solid(accent)}
            >
              <HeartPulse className="h-4 w-4" />
            </div>
            <span
              className="text-base font-bold tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-teal-950/70 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-teal-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-semibold transition hover:opacity-90"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#book" }} />
          </div>
        </div>
      </header>

      {/* Calm Airy Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
            style={{ backgroundColor: `${accent}14`, color: accentText }}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {data.heroBadge}
          </div>
          <h1
            className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-[#0D2220] sm:text-5xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#3F5B58] sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold shadow-lg shadow-teal-900/15"
              style={solid(accent)}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#treatments"
              className="inline-flex items-center rounded-full border border-teal-900/20 bg-white px-6 py-3.5 text-xs font-semibold text-teal-950 hover:bg-teal-50"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[32px] bg-white p-3 shadow-xl shadow-teal-950/5">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full rounded-[24px] object-cover sm:h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-6 shadow-sm sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="text-center">
              <div
                className="text-2xl font-bold sm:text-3xl"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: accentText }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-xs text-[#4C6B67]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-[#0D2220] sm:text-4xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-teal-900/10 bg-white sm:flex-row"
            >
              <img
                src={item.image || data.secondaryImage}
                alt={item.title}
                className="h-44 w-full object-cover sm:h-auto sm:w-44"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold" style={{ color: accentText }}>
                      {item.subtitle || item.badge}
                    </span>
                    <span className="font-bold text-[#0D2220]">{item.price}</span>
                  </div>
                  <h3
                    className="mt-2 text-lg font-bold text-[#0D2220]"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C6B67]">{item.description}</p>
                </div>
                {item.meta && (
                  <div className="mt-3 text-[11px] font-medium text-teal-800">{item.meta}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="approach" />

      {/* Care Plans */}
      <section id="plans" className="bg-[#E6F2F0]/70 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
              {data.pricingLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-[#0D2220] sm:text-4xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.pricingHeadline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl border p-7 ${
                  tier.highlighted
                    ? "border-transparent shadow-xl"
                    : "border-teal-900/10 bg-white text-[#0D2220]"
                }`}
                style={tier.highlighted ? solid(accent) : undefined}
              >
                <div>
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-xs opacity-95">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs opacity-95">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 text-sm">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#book"
                  className={`mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-semibold ${
                    tier.highlighted ? "bg-white text-teal-950" : "bg-teal-950 text-white"
                  }`}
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
      <footer id="book" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2
              className="text-3xl font-bold text-[#0D2220]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#4C6B67]">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1.5 text-sm text-[#3F5B58]">
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> <PhoneLink phone={data.phone} /></div>
            <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" style={{ color: accent }} /> {data.hours}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["email"]} />
    </div>
  );
}
