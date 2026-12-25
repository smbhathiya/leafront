"use client";

import React from "react";
import { ArrowUpRight, Flame, MapPin, Phone, Clock } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function NeonIzakaya({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#FF4D2E";

  return (
    <div
      className="min-h-screen bg-[#111114] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Bold Urban Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111114]/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div
            className="flex items-center gap-2 text-lg font-extrabold tracking-wider uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <Flame className="h-5 w-5" style={{ color: accent }} />
            {data.logoText}
          </div>
          <nav className="hidden items-center gap-6 text-xs font-bold tracking-wider text-zinc-400 uppercase md:flex">
            <a href="#dishes" className="hover:text-white">Menu</a>
            <a href="#vibe" className="hover:text-white">Kitchen</a>
            <a href="#tables" className="hover:text-white">Tables</a>
          </nav>
          <a
            href="#book"
            className="rounded-lg px-4 py-2 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Kinetic Urban Hero */}
      <section className="relative overflow-hidden px-6 pt-16 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
            {data.heroBadge}
          </div>

          <h1
            className="mt-6 text-5xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-7xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-zinc-400">{data.heroSubheadline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
                  style={{ backgroundColor: accent }}
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#dishes"
                  className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/10"
                >
                  {data.secondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-white/15">
                <img
                  src={data.heroImage}
                  alt={data.businessName}
                  className="h-72 w-full object-cover sm:h-96"
                />
                <div
                  className="absolute bottom-4 left-4 rounded-lg px-3.5 py-2 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
                  style={{ backgroundColor: "#FBBF24" }}
                >
                  {data.hours}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Ribbon Bar */}
      <div
        className="overflow-hidden py-3 text-xs font-extrabold tracking-[0.25em] text-zinc-950 uppercase"
        style={{ backgroundColor: accent, fontFamily: "'Syne', sans-serif" }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6">
          {data.stats.map((s, i) => (
            <span key={i}>
              {s.value} {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Visual Dish Grid */}
      <section id="dishes" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold uppercase sm:text-5xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((dish) => (
            <div
              key={dish.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#19191F] sm:flex-row"
            >
              <img
                src={dish.image || data.secondaryImage}
                alt={dish.title}
                className="h-48 w-full object-cover sm:h-auto sm:w-44"
              />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded px-2 py-0.5 text-[10px] font-extrabold text-zinc-950 uppercase"
                      style={{ backgroundColor: "#FBBF24" }}
                    >
                      {dish.badge || "Hot"}
                    </span>
                    <span className="text-lg font-extrabold" style={{ color: accent }}>
                      {dish.price}
                    </span>
                  </div>
                  <h3
                    className="mt-3 text-xl font-bold text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {dish.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {dish.description}
                  </p>
                </div>
                {dish.meta && (
                  <div className="mt-3 text-[11px] font-semibold text-zinc-500 uppercase">
                    {dish.meta}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Group Tables / Packages */}
      <section id="tables" className="border-y border-white/10 bg-[#17171C] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-extrabold uppercase sm:text-4xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border p-6"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                  backgroundColor: "#111114",
                }}
              >
                <div>
                  <div className="text-xs font-extrabold tracking-wider uppercase" style={{ color: accent }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 text-4xl font-extrabold text-white">
                    {tier.price}
                    <span className="text-xs font-normal text-zinc-500"> {tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-xs text-zinc-300">
                    {tier.features.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#book"
                  className="mt-7 block rounded-lg py-2.5 text-center text-xs font-extrabold uppercase"
                  style={{
                    backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                    color: tier.highlighted ? "#111114" : "#ffffff",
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
      <footer id="book" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2
              className="text-4xl font-extrabold uppercase"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1.5 text-xs text-zinc-300">
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</div>
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> {data.phone}</div>
            <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" style={{ color: accent }} /> {data.hours}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
