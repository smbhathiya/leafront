"use client";

import React from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function VelvetMotion({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#F43F5E";

  return (
    <div
      className="min-h-screen bg-[#08070C] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08070C]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-lg font-bold tracking-wider uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#studio" className="hover:text-white">Studio</a>
            <a href="#retainers" className="hover:text-white">Retainers</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full px-5 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Atmospheric Velvet Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute top-0 right-1/4 h-96 w-96 rounded-full opacity-25 blur-[130px]"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs text-zinc-300">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 max-w-4xl text-5xl leading-[1.03] font-bold tracking-tight text-white sm:text-7xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold text-white shadow-xl"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              {data.secondaryCta}
            </a>
          </div>

          {/* Stats Glass Bar */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.stats.map((s, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md"
              >
                <div
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staggered Case Studies */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-white sm:text-5xl"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.offerings.map((item, idx) => (
            <div
              key={item.id}
              className={`group overflow-hidden rounded-3xl border border-white/10 bg-[#12101A] transition hover:border-white/25 ${
                idx % 2 === 1 ? "md:mt-10" : ""
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={item.image || data.heroImage}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: accent }} className="font-semibold">
                    {item.subtitle || item.badge}
                  </span>
                  <span className="text-zinc-500">{item.meta}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-white"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retainers */}
      <section id="retainers" className="border-y border-white/10 bg-white/[0.02] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
              {data.pricingLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-white sm:text-4xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.pricingHeadline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-3xl border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                  backgroundColor: tier.highlighted ? `${accent}14` : "#0E0C15",
                }}
              >
                <div>
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  <div className="mt-3 text-4xl font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {tier.price}
                    <span className="text-xs font-normal text-zinc-500"> {tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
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
                  className="mt-7 block rounded-full py-3 text-center text-xs font-semibold text-white"
                  style={{ backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)" }}
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              className="text-3xl font-bold text-white sm:text-4xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">{data.ctaSubheadline}</p>
          </div>
          <div className="text-xs text-zinc-400 md:text-right">
            <div className="font-semibold text-white">{data.email}</div>
            <div className="mt-1">{data.phone} · {data.address}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
