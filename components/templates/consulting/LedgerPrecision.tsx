"use client";

import React from "react";
import { ArrowUpRight, Check, TrendingUp } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function LedgerPrecision({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#059669";

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-900"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" style={{ color: accent }} />
            <span
              className="text-base font-bold tracking-tight text-slate-950"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-600 md:flex">
            <a href="#pillars" className="hover:text-slate-950">Services</a>
            <a href="#firm" className="hover:text-slate-950">Approach</a>
            <a href="#tiers" className="hover:text-slate-950">Retainers</a>
          </nav>
          <a
            href="#contact"
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Data-Forward Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="inline-block rounded-md px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: `${accent}15`, color: accent }}
            >
              {data.heroBadge}
            </span>
            <h1
              className="mt-5 text-4xl leading-tight font-bold tracking-tight text-slate-950 sm:text-6xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#pillars"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-xs font-semibold text-slate-800"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {data.stats.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="font-mono text-3xl font-bold" style={{ color: accent }}>
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="pillars" className="border-y border-slate-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs font-semibold uppercase" style={{ color: accent }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold text-slate-950"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {data.offerings.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <span className="font-mono text-xs font-bold" style={{ color: accent }}>
                  {item.badge}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
                {item.meta && (
                  <div className="mt-4 font-mono text-[11px] text-slate-500">{item.meta}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retainers */}
      <section id="tiers" className="mx-auto max-w-6xl px-6 py-20">
        <h2
          className="text-3xl font-bold text-slate-950"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {data.pricingHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-2xl border p-7"
              style={{
                borderColor: tier.highlighted ? accent : "#E2E8F0",
                backgroundColor: tier.highlighted ? "#0F172A" : "#FFFFFF",
                color: tier.highlighted ? "#FFFFFF" : "#0F172A",
              }}
            >
              <div>
                <h3 className="text-base font-bold">{tier.name}</h3>
                <div className="mt-3 font-mono text-3xl font-bold">
                  {tier.price} <span className="text-xs font-normal opacity-65">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs opacity-75">{tier.description}</p>
                <ul className="mt-5 space-y-2 text-xs">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-7 block rounded-lg py-2.5 text-center text-xs font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200 bg-white px-6 py-14 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row">
          <span className="font-semibold text-slate-900">{data.businessName} · {data.address}</span>
          <span>{data.email} · {data.phone}</span>
        </div>
      </footer>
    </div>
  );
}
