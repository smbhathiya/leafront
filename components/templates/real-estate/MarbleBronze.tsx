"use client";

import React from "react";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function MarbleBronze({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C5A059";

  return (
    <div
      className="min-h-screen bg-[#0F1412] text-[#F3EFE7]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#F3EFE7]/10 bg-[#0F1412]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-[0.22em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-[11px] tracking-[0.18em] text-[#F3EFE7]/70 uppercase md:flex">
            <a href="#estates" className="hover:text-white">Estates</a>
            <a href="#advisory" className="hover:text-white">Advisory</a>
            <a href="#services" className="hover:text-white">Representation</a>
            <a href="#concierge" className="hover:text-white">Private Desk</a>
          </nav>
          <a
            href="#concierge"
            className="border px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase"
            style={{ borderColor: accent, color: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Full-Bleed Architectural Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[560px] w-full">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1412] via-[#0F1412]/55 to-[#0F1412]/25" />

          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-14">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase" style={{ color: accent }}>
              {data.heroBadge}
            </p>
            <h1
              className="mt-3 max-w-3xl text-5xl leading-[1.03] font-medium text-white sm:text-7xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-[#F3EFE7]/80">{data.heroSubheadline}</p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#estates"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#0F1412] uppercase"
                style={{ backgroundColor: accent }}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#concierge"
                className="inline-flex items-center border border-white/30 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm hover:bg-white/10"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Volume Bar */}
        <div className="border-y border-[#F3EFE7]/10 bg-[#141B18]">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#F3EFE7]/10 sm:grid-cols-4 sm:divide-y-0">
            {data.stats.map((s, idx) => (
              <div key={idx} className="px-6 py-6">
                <div
                  className="text-3xl font-semibold"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: accent }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-[11px] tracking-wider text-[#F3EFE7]/60 uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Estates Grid */}
      <section id="estates" className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase" style={{ color: accent }}>
              {data.offeringsLabel}
            </p>
            <h2
              className="mt-2 text-4xl font-medium text-white sm:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.offeringsHeadline}
            </h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.offerings.map((prop) => (
            <div
              key={prop.id}
              className="group overflow-hidden border border-[#F3EFE7]/10 bg-[#141B18]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={prop.image || data.secondaryImage}
                  alt={prop.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                {prop.badge && (
                  <span
                    className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#0F1412] uppercase"
                    style={{ backgroundColor: accent }}
                  >
                    {prop.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#F3EFE7]/60">{prop.subtitle}</div>
                    <h3
                      className="mt-1 text-2xl font-medium text-white"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {prop.title}
                    </h3>
                  </div>
                  <div
                    className="text-xl font-semibold"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: accent }}
                  >
                    {prop.price}
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#F3EFE7]/70">
                  {prop.description}
                </p>
                {prop.meta && (
                  <div className="mt-4 border-t border-[#F3EFE7]/10 pt-3 text-[11px] tracking-wider text-[#F3EFE7]/60 uppercase">
                    {prop.meta}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Representation Services */}
      <section id="services" className="border-y border-[#F3EFE7]/10 bg-[#141B18] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] tracking-[0.24em] uppercase" style={{ color: accent }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border border-[#F3EFE7]/15 bg-[#0F1412] p-7"
              >
                <div>
                  <div className="text-xs tracking-[0.18em] uppercase" style={{ color: accent }}>
                    {tier.price} {tier.period}
                  </div>
                  <h3
                    className="mt-2 text-2xl font-medium text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F3EFE7]/70">
                    {tier.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#F3EFE7]/10 pt-4 text-xs text-[#F3EFE7]/80">
                    {tier.features.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#concierge"
                  className="mt-7 block border py-2.5 text-center text-[11px] font-semibold tracking-[0.18em] uppercase"
                  style={{
                    borderColor: accent,
                    backgroundColor: tier.highlighted ? accent : "transparent",
                    color: tier.highlighted ? "#0F1412" : accent,
                  }}
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="concierge" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2
              className="text-4xl font-medium text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 max-w-lg text-xs text-[#F3EFE7]/70">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1.5 text-xs text-[#F3EFE7]/80">
            <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" style={{ color: accent }} /> {data.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> {data.phone}</div>
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
