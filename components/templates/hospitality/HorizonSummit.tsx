"use client";

import React from "react";
import { ArrowUpRight, Calendar, Check, Sparkles } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function HorizonSummit({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#E879F9";

  return (
    <div
      className="min-h-screen bg-[#080912] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Conference Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080912]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-lg font-extrabold tracking-wider uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-bold tracking-wider text-zinc-400 uppercase md:flex">
            <a href="#tracks" className="hover:text-white">Highlights</a>
            <a href="#venue" className="hover:text-white">Experience</a>
            <a href="#passes" className="hover:text-white">Passes</a>
          </nav>
          <a
            href="#passes"
            className="rounded-full px-5 py-2 text-xs font-extrabold text-zinc-950 uppercase"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Electric Stage Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: `radial-gradient(circle, ${accent}, #6366F1)` }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-semibold text-zinc-200">
            <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 text-5xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-7xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <a
              href="#passes"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-extrabold text-zinc-950 uppercase"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#tracks"
              className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-xs font-bold text-white uppercase hover:bg-white/10"
            >
              {data.secondaryCta}
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.stats.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-white/10 bg-[#141628]/80 p-5">
                <div
                  className="text-3xl font-extrabold"
                  style={{ fontFamily: "'Syne', sans-serif", color: accent }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks / Experiences */}
      <section id="tracks" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-extrabold uppercase sm:text-5xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-3xl border border-white/10 bg-[#141628]/70">
              <img
                src={item.image || data.heroImage}
                alt={item.title}
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 font-bold uppercase" style={{ color: accent }}>
                    <Sparkles className="h-3.5 w-3.5" /> {item.badge}
                  </span>
                  <span className="font-bold text-white">{item.price}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tickets / Passes */}
      <section id="passes" className="border-y border-white/10 bg-[#0F1120] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-center text-3xl font-extrabold uppercase sm:text-4xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-3xl border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.12)",
                  backgroundColor: "#080912",
                }}
              >
                <div>
                  <div className="text-xs font-extrabold uppercase" style={{ color: accent }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 text-4xl font-extrabold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {tier.price} <span className="text-xs font-normal text-zinc-500">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{tier.description}</p>
                  <ul className="mt-6 space-y-2 text-xs text-zinc-300">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#venue"
                  className="mt-7 block rounded-full py-3 text-center text-xs font-extrabold uppercase"
                  style={{
                    backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                    color: tier.highlighted ? "#080912" : "#ffffff",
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
      <footer id="venue" className="mx-auto max-w-6xl px-6 py-14 text-xs text-zinc-500">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span className="font-bold text-white">{data.businessName} · {data.address}</span>
          <span>{data.email} · {data.phone}</span>
        </div>
      </footer>
    </div>
  );
}
