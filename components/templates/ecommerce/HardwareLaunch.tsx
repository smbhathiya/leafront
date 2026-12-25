"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function HardwareLaunch({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#F97316";

  return (
    <div
      className="min-h-screen bg-[#060608] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Industrial Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060608]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="font-mono text-sm font-bold tracking-[0.2em] uppercase"
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 font-mono text-xs text-zinc-400 md:flex">
            <a href="#lineup" className="hover:text-white">HARDWARE</a>
            <a href="#engineering" className="hover:text-white">SPECS</a>
            <a href="#editions" className="hover:text-white">EDITIONS</a>
          </nav>
          <a
            href="#editions"
            className="rounded-full px-4 py-1.5 font-mono text-xs font-bold text-zinc-950 uppercase"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Industrial Matte Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24">
        <div className="text-center">
          <span
            className="inline-block rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase"
            style={{ borderColor: `${accent}66`, color: accent }}
          >
            {data.heroBadge}
          </span>
          <h1
            className="mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight text-white sm:text-7xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a
              href="#lineup"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-xs font-bold text-zinc-950 uppercase"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#engineering"
              className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-mono text-xs text-zinc-200 uppercase hover:bg-white/5"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#121216] p-3">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-80 w-full rounded-2xl object-cover sm:h-[460px]"
          />
        </div>

        {/* Spec Strip */}
        <div id="engineering" className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.stats.map((s, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-[#121216] p-5">
              <div className="font-mono text-2xl font-bold" style={{ color: accent }}>
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-400 uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Hardware Lineup */}
      <section id="lineup" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-white sm:text-5xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#121216]"
            >
              <img
                src={item.image || data.secondaryImage}
                alt={item.title}
                className="h-60 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span style={{ color: accent }}>{item.badge || item.subtitle}</span>
                  <span className="font-bold text-white">{item.price}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editions */}
      <section id="editions" className="border-y border-white/10 bg-[#0E0E12] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-white sm:text-4xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-3xl border p-7"
                style={{
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                  backgroundColor: "#060608",
                }}
              >
                <div>
                  <div className="font-mono text-xs uppercase" style={{ color: accent }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 font-mono text-4xl font-bold text-white">
                    {tier.price}
                    <span className="text-xs font-normal text-zinc-500"> {tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-xs text-zinc-300">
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
                  className="mt-7 block rounded-full py-3 text-center font-mono text-xs font-bold uppercase"
                  style={{
                    backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.08)",
                    color: tier.highlighted ? "#060608" : "#ffffff",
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
      <footer id="footer" className="mx-auto max-w-6xl px-6 py-14 font-mono text-xs text-zinc-500">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span>{data.businessName} · {data.address}</span>
          <span>{data.email}</span>
        </div>
      </footer>
    </div>
  );
}
