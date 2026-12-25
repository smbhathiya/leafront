"use client";

import React from "react";
import { ArrowRight, Check, Scale, Phone, Mail, MapPin } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function SovereignAdvisory({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C6A87C";

  return (
    <div
      className="min-h-screen bg-[#0A111F] text-slate-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Institutional Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A111F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2.5">
            <Scale className="h-4 w-4" style={{ color: accent }} />
            <span
              className="text-xl tracking-[0.2em] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.logoText}
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-[11px] tracking-[0.16em] text-slate-400 uppercase md:flex">
            <a href="#practices" className="hover:text-white">Practices</a>
            <a href="#firm" className="hover:text-white">The Firm</a>
            <a href="#mandates" className="hover:text-white">Advisory</a>
            <a href="#briefing" className="hover:text-white">Contact</a>
          </nav>
          <a
            href="#briefing"
            className="border px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase"
            style={{ borderColor: accent, color: accent }}
          >
            Briefing
          </a>
        </div>
      </header>

      {/* Executive Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase" style={{ color: accent }}>
            {data.heroBadge}
          </p>
          <h1
            className="mt-4 text-5xl leading-[1.03] font-medium text-white sm:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-300">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#briefing"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0A111F] uppercase"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#practices"
              className="inline-flex items-center border border-white/20 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-white/5"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-white/15 p-2">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Volume Metrics */}
      <section className="border-y border-white/10 bg-[#0E172A]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, idx) => (
            <div key={idx} className="p-6 text-center">
              <div
                className="text-4xl font-medium"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: accent }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] tracking-widest text-slate-400 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practices" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-4xl font-medium text-white sm:text-5xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((p, idx) => (
            <div key={p.id} className="border border-white/10 bg-[#0E172A]/60 p-8">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: accent }} className="font-semibold">
                  {p.badge || `0${idx + 1}`}
                </span>
                <span className="text-slate-400">{p.meta}</span>
              </div>
              <h3
                className="mt-4 text-3xl font-medium text-white"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {p.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Advisory Retainers */}
      <section id="mandates" className="border-y border-white/10 bg-[#0E172A] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-4xl font-medium text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border p-8"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.12)",
                  backgroundColor: "#0A111F",
                }}
              >
                <div>
                  <h3
                    className="text-2xl font-medium text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {tier.name}
                  </h3>
                  <div className="mt-3 text-3xl font-light" style={{ color: accent }}>
                    {tier.price} <span className="text-xs text-slate-400">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{tier.description}</p>
                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-slate-300">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#briefing"
                  className="mt-8 block border py-3 text-center text-[11px] font-semibold tracking-[0.16em] uppercase"
                  style={{
                    borderColor: accent,
                    backgroundColor: tier.highlighted ? accent : "transparent",
                    color: tier.highlighted ? "#0A111F" : accent,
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
      <footer id="briefing" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2
              className="text-4xl font-medium text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 max-w-lg text-xs text-slate-400">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" style={{ color: accent }} /> {data.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> {data.phone}</div>
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
