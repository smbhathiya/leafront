"use client";

import React from "react";
import { Activity, ArrowRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function CryoLab({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#38BDF8";

  return (
    <div
      className="min-h-screen bg-[#070D10] text-slate-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Telemetry Header */}
      <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-[#070D10]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider">
            <Activity className="h-4 w-4" style={{ color: accent }} />
            {data.logoText}
          </div>
          <nav className="hidden items-center gap-7 font-mono text-xs text-slate-400 md:flex">
            <a href="#modalities" className="hover:text-white">MODALITIES</a>
            <a href="#telemetry" className="hover:text-white">BIOMETRICS</a>
            <a href="#access" className="hover:text-white">ACCESS</a>
          </nav>
          <a
            href="#access"
            className="rounded-md px-4 py-2 font-mono text-xs font-bold text-slate-950"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Futuristic Recovery Hero */}
      <section className="relative overflow-hidden px-6 py-20">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full opacity-20 blur-[130px]"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px]" style={{ color: accent }}>
              {data.heroBadge}
            </div>
            <h1
              className="mt-6 text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#access"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-mono text-xs font-bold text-slate-950"
                style={{ backgroundColor: accent }}
              >
                {data.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#modalities"
                className="inline-flex items-center rounded-lg border border-white/15 px-6 py-3.5 font-mono text-xs text-slate-200 hover:bg-white/5"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0F1A20] p-3">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-72 w-full rounded-xl object-cover"
              />
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {data.stats.map((s, i) => (
                  <div key={i} className="rounded-lg border border-white/10 bg-[#070D10] p-3">
                    <div className="font-mono text-lg font-bold" style={{ color: accent }}>
                      {s.value}
                    </div>
                    <div className="text-[10px] text-slate-400 uppercase">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modalities */}
      <section id="modalities" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-white sm:text-4xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {data.offerings.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#0F1A20]/70 p-6 transition hover:border-cyan-400/40"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: accent }}>PROTOCOL 0{idx + 1}</span>
                <span className="text-slate-400">{item.meta || item.badge}</span>
              </div>
              <h3
                className="mt-3 text-xl font-bold text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Access Passes */}
      <section id="access" className="border-y border-white/10 bg-[#0B1318] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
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
                  backgroundColor: "#070D10",
                }}
              >
                <div>
                  <div className="font-mono text-xs uppercase" style={{ color: accent }}>
                    {tier.name}
                  </div>
                  <div className="mt-3 font-mono text-3xl font-bold text-white">
                    {tier.price} <span className="text-xs font-normal text-slate-400">{tier.period}</span>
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
                  href="#footer"
                  className="mt-7 block rounded-lg py-2.5 text-center font-mono text-xs font-bold"
                  style={{
                    backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.08)",
                    color: tier.highlighted ? "#070D10" : "#ffffff",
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
      <footer id="footer" className="mx-auto max-w-6xl px-6 py-14 font-mono text-xs text-slate-500">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span>{data.businessName} · {data.address}</span>
          <span>{data.email} · {data.phone}</span>
        </div>
      </footer>
    </div>
  );
}
