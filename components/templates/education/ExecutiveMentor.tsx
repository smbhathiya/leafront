"use client";

import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function ExecutiveMentor({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C2410C";

  return (
    <div
      className="min-h-screen bg-[#FAF8F5] text-[#1C1917]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Editorial Personal Brand Header */}
      <header className="border-b border-stone-200 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <span
            className="text-xl font-medium"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-medium text-stone-600 md:flex">
            <a href="#framework" className="hover:text-stone-950">Framework</a>
            <a href="#philosophy" className="hover:text-stone-950">About</a>
            <a href="#programs" className="hover:text-stone-950">Coaching</a>
          </nav>
          <a
            href="#programs"
            className="rounded-full px-5 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Personal Authority Hero */}
      <section className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
            {data.heroBadge}
          </p>
          <h1
            className="mt-4 text-4xl leading-[1.06] font-medium text-stone-950 sm:text-6xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#programs"
              className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-xs font-semibold text-white"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#framework"
              className="inline-flex items-center rounded-full border border-stone-300 px-6 py-3 text-xs font-semibold text-stone-900"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-80 w-full rounded-3xl object-cover shadow-md sm:h-96"
          />
        </div>
      </section>

      {/* Methodology Pillars */}
      <section id="framework" className="border-y border-stone-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-medium text-stone-950 sm:text-4xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.offerings.map((item) => (
              <div key={item.id} className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6">
                <span className="text-[11px] font-semibold uppercase" style={{ color: accent }}>
                  {item.badge} · {item.subtitle}
                </span>
                <h3
                  className="mt-2 text-xl font-medium text-stone-950"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Tracks */}
      <section id="programs" className="mx-auto max-w-5xl px-6 py-20">
        <h2
          className="text-3xl font-medium text-stone-950 sm:text-4xl"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {data.pricingHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7"
            >
              <div>
                <h3 className="text-lg font-medium" style={{ fontFamily: "'Fraunces', serif" }}>
                  {tier.name}
                </h3>
                <div className="mt-3 text-3xl font-bold text-stone-950">
                  {tier.price} <span className="text-xs font-normal text-stone-500">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs text-stone-600">{tier.description}</p>
                <ul className="mt-5 space-y-2 text-xs text-stone-700">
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
                className="mt-7 block rounded-full py-2.5 text-center text-xs font-semibold text-white"
                style={{ backgroundColor: tier.highlighted ? accent : "#1C1917" }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="border-t border-stone-200 px-6 py-14 text-xs text-stone-500">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 sm:flex-row">
          <span>© {new Date().getFullYear()} {data.businessName}</span>
          <span>{data.email} · {data.hours}</span>
        </div>
      </footer>
    </div>
  );
}
