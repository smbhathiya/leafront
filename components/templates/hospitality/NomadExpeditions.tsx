"use client";

import React from "react";
import { ArrowRight, Check, Compass, MapPin } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function NomadExpeditions({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#F59E0B";

  return (
    <div
      className="min-h-screen bg-[#0E1614] text-emerald-50"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E1614]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5" style={{ color: accent }} />
            <span
              className="text-base font-bold tracking-wider uppercase"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.logoText}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-emerald-100/70 md:flex">
            <a href="#itineraries" className="hover:text-white">Itineraries</a>
            <a href="#ethos" className="hover:text-white">Ethos</a>
            <a href="#departures" className="hover:text-white">Departures</a>
          </nav>
          <a
            href="#departures"
            className="rounded-full px-5 py-2 text-xs font-bold text-[#0E1614]"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Earth & Ocean Adventure Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
            style={{ backgroundColor: `${accent}20`, color: accent }}
          >
            {data.heroBadge}
          </span>
          <h1
            className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-emerald-100/75 sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#itineraries"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold text-[#0E1614]"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#ethos"
              className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#172521] p-2.5">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full rounded-2xl object-cover sm:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Itineraries */}
      <section id="itineraries" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-white sm:text-4xl"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.offerings.map((trip) => (
            <div
              key={trip.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#172521]/80"
            >
              <img
                src={trip.image || data.secondaryImage}
                alt={trip.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase" style={{ color: accent }}>
                    {trip.badge} · {trip.meta}
                  </span>
                  <span className="font-bold text-white">{trip.price}</span>
                </div>
                <h3
                  className="mt-2 text-2xl font-bold text-white"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {trip.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/70">
                  {trip.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departures / Packages */}
      <section id="departures" className="border-y border-white/10 bg-[#131F1C] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold text-white sm:text-4xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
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
                  backgroundColor: "#0E1614",
                }}
              >
                <div>
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  <div className="mt-3 text-3xl font-bold" style={{ color: accent }}>
                    {tier.price} <span className="text-xs font-normal text-emerald-100/60">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-emerald-100/70">{tier.description}</p>
                  <ul className="mt-5 space-y-2 text-xs text-emerald-100/85">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#ethos"
                  className="mt-7 block rounded-full py-2.5 text-center text-xs font-bold"
                  style={{
                    backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                    color: tier.highlighted ? "#0E1614" : "#ffffff",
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
      <footer id="ethos" className="mx-auto max-w-6xl px-6 py-14 text-xs text-emerald-100/60">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <span className="flex items-center gap-1.5 font-semibold text-white">
            <MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}
          </span>
          <span>{data.email} · {data.phone}</span>
        </div>
      </footer>
    </div>
  );
}
