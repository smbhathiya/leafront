"use client";

import React from "react";
import { ArrowRight, Building2, Check, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function SkylineEstates({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#3B82F6";

  return (
    <div
      className="min-h-screen bg-[#0B0E14] text-slate-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Sleek Brokerage Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0E14]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5" style={{ color: accent }} />
            <span
              className="text-base font-bold tracking-wide uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.logoText}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-400 md:flex">
            <a href="#listings" className="hover:text-white">Listings</a>
            <a href="#about" className="hover:text-white">Market</a>
            <a href="#advisory" className="hover:text-white">Advisory</a>
          </nav>
          <a
            href="#advisor"
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Modern Midnight Portal Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
              style={{ backgroundColor: `${accent}22`, color: accent }}
            >
              {data.heroBadge}
            </span>
            <h1
              className="mt-5 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#listings"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                {data.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#advisor"
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141923] p-2">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-80 w-full rounded-xl object-cover sm:h-96"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="rounded-xl border border-white/10 bg-[#141923]/70 p-5">
              <div className="text-2xl font-extrabold text-white">{s.value}</div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-white sm:text-4xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#141923] transition hover:border-white/25"
            >
              <div className="relative">
                <img
                  src={item.image || data.secondaryImage}
                  alt={item.title}
                  className="h-60 w-full object-cover"
                />
                {item.badge && (
                  <span
                    className="absolute top-3 left-3 rounded-md px-2.5 py-1 text-[10px] font-bold text-white uppercase"
                    style={{ backgroundColor: accent }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400">{item.subtitle}</p>
                  </div>
                  <span className="text-lg font-bold" style={{ color: accent }}>
                    {item.price}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">{item.description}</p>
                {item.meta && (
                  <div className="mt-4 rounded-lg bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-slate-300">
                    {item.meta}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Advisory Tiers */}
      <section id="advisory" className="border-y border-white/10 bg-[#10141D] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141923] p-6"
              >
                <div>
                  <h3 className="text-base font-bold text-white">{tier.name}</h3>
                  <div className="mt-2 text-2xl font-bold" style={{ color: accent }}>
                    {tier.price} <span className="text-xs text-slate-400">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-xs text-slate-300">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#advisor"
                  className="mt-6 block rounded-lg py-2.5 text-center text-xs font-semibold text-white"
                  style={{ backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.08)" }}
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="advisor" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-white">{data.ctaHeadline}</h2>
            <p className="mt-1 text-xs text-slate-400">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-xs text-slate-400 sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end"><Phone className="h-3.5 w-3.5" /> {data.phone}</div>
            <div className="flex items-center gap-1.5 sm:justify-end"><MapPin className="h-3.5 w-3.5" /> {data.address}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
