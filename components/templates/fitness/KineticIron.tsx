"use client";

import React from "react";
import { ArrowUpRight, Check, Dumbbell, MapPin, Clock } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function KineticIron({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#D9F99D";

  return (
    <div
      className="min-h-screen bg-[#09090B] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Athletic Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div
            className="flex items-center gap-2 text-lg font-extrabold tracking-widest uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <Dumbbell className="h-5 w-5" style={{ color: accent }} />
            {data.logoText}
          </div>
          <nav className="hidden items-center gap-7 text-xs font-bold tracking-wider text-zinc-400 uppercase md:flex">
            <a href="#pillars" className="hover:text-white">Training</a>
            <a href="#club" className="hover:text-white">The Club</a>
            <a href="#memberships" className="hover:text-white">Join</a>
          </nav>
          <a
            href="#memberships"
            className="px-5 py-2 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* High-Voltage Athletic Hero */}
      <section className="relative overflow-hidden px-6 pt-16 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="inline-block border border-white/20 px-3 py-1 text-[11px] font-bold tracking-widest uppercase" style={{ color: accent }}>
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 text-5xl leading-[0.94] font-extrabold tracking-tight text-white uppercase sm:text-7xl lg:text-8xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-zinc-400">{data.heroSubheadline}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#memberships"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
                  style={{ backgroundColor: accent }}
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#pillars"
                  className="inline-flex items-center border border-white/20 px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/10"
                >
                  {data.secondaryCta}
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-72 w-full object-cover grayscale contrast-125 sm:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Volt Stats Bar */}
      <section style={{ backgroundColor: accent }} className="text-zinc-950">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-zinc-950/15 sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, idx) => (
            <div key={idx} className="p-6">
              <div
                className="text-3xl font-extrabold sm:text-4xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-bold tracking-wider uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Training Pillars */}
      <section id="pillars" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold uppercase sm:text-5xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div key={item.id} className="group overflow-hidden border border-white/10 bg-[#121216]">
              <img
                src={item.image || data.secondaryImage}
                alt={item.title}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase">
                  <span style={{ color: accent }}>{item.subtitle}</span>
                  <span className="text-zinc-500">{item.meta}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-extrabold text-white uppercase"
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

      {/* Memberships */}
      <section id="memberships" className="border-y border-white/10 bg-[#111115] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-4xl font-extrabold uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.12)",
                  backgroundColor: "#09090B",
                }}
              >
                <div>
                  <div className="text-xs font-extrabold tracking-widest uppercase" style={{ color: accent }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 text-4xl font-extrabold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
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
                  href="#footer"
                  className="mt-8 block py-3 text-center text-xs font-extrabold tracking-wider uppercase"
                  style={{
                    backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                    color: tier.highlighted ? "#09090B" : "#ffffff",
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
      <footer id="footer" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-3xl font-extrabold uppercase"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-xs text-zinc-400">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-xs text-zinc-400 sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
            <div className="flex items-center gap-1.5 sm:justify-end"><Clock className="h-3.5 w-3.5" style={{ color: accent }} /> {data.hours}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
