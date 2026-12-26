"use client";

import React from "react";
import { ArrowRight, Check, Sparkles, Phone, MapPin } from "lucide-react";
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
  { label: "Treatments", href: "#services" },
  { label: "Technology", href: "#why" },
  { label: "Pricing", href: "#plans" },
];

export default function PrecisionDental({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#0284C7";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#FFFFFF",
    surface: "#F0F9FF",
    text: "#0F172A",
    muted: "#475569",
    line: "#CBD5E1",
    accent,
    headingFont: "'Outfit', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-white text-slate-900"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Crisp Geometric Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-lg font-bold tracking-tight text-slate-950"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-600 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-slate-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-xl px-4 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#book" }} />
          </div>
        </div>
      </header>

      {/* Clean Split Hero */}
      <section className="bg-gradient-to-b from-[#F0F9FF] to-white px-6 pt-16 pb-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200">
              <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
              {data.heroBadge}
            </div>
            <h1
              className="mt-5 text-4xl leading-tight font-bold tracking-tight text-slate-950 sm:text-6xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#book"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-semibold shadow-lg"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full rounded-3xl object-cover shadow-xl sm:h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.offerings.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-sky-300 hover:shadow-md"
            >
              <div>
                <span
                  className="inline-block rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase"
                  style={{ backgroundColor: `${accent}18`, color: accentText }}
                >
                  {item.badge || "Care"}
                </span>
                <h3
                  className="mt-4 text-lg font-bold text-slate-950"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-bold text-slate-900">
                {item.price || item.meta}
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="why" image />

      {/* Plans */}
      <section id="plans" className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.12)",
                  backgroundColor: tier.highlighted ? "#0F1E30" : "rgba(255,255,255,0.03)",
                }}
              >
                <div>
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  <div className="mt-3 text-4xl font-bold">
                    {tier.price} <span className="text-xs font-normal text-slate-400">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-300">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#book"
                  className="mt-7 block rounded-xl min-h-11 py-3.5 text-center text-xs font-semibold"
                  style={tier.highlighted ? solid(accent) : { backgroundColor: "rgba(255,255,255,0.1)", color: "#FFFFFF" }}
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
      <footer id="book" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">{data.ctaHeadline}</h2>
            <p className="mt-1 text-xs text-slate-600">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-sm text-slate-600 sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> <PhoneLink phone={data.phone} /></div>
            <div className="flex items-center gap-1.5 sm:justify-end"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["email", "hours"]} />
    </div>
  );
}
