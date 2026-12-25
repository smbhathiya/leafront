"use client";

import React from "react";
import { ArrowRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function NoirTasting({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#D4AF37";

  return (
    <div
      className="min-h-screen bg-[#0D0B0A] text-[#F5EFE6]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Minimalist Fine-Dining Nav */}
      <header className="border-b border-[#F5EFE6]/10 bg-[#0D0B0A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-[11px] tracking-[0.18em] text-[#F5EFE6]/70 uppercase md:flex">
            <a href="#menu" className="hover:text-white">Menu</a>
            <a href="#philosophy" className="hover:text-white">Philosophy</a>
            <a href="#experiences" className="hover:text-white">Tasting</a>
            <a href="#reserve" className="hover:text-white">Reserve</a>
          </nav>
          <a
            href="#reserve"
            className="border px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition hover:bg-white hover:text-black"
            style={{ borderColor: accent, color: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Asymmetrical Split Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p
            className="text-[11px] font-medium tracking-[0.25em] uppercase"
            style={{ color: accent }}
          >
            {data.heroBadge}
          </p>
          <h1
            className="mt-5 text-5xl leading-[1.04] font-medium text-[#FAF6F0] sm:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F5EFE6]/70">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0D0B0A] uppercase transition hover:brightness-110"
              style={{ backgroundColor: accent }}
            >
              {data.primaryCta}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#menu"
              className="border-b border-[#F5EFE6]/30 pb-1 text-xs tracking-[0.16em] text-[#F5EFE6]/80 uppercase hover:border-white hover:text-white"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden border border-[#F5EFE6]/15 p-2.5">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
            <div className="absolute right-6 bottom-6 border border-[#F5EFE6]/20 bg-[#0D0B0A]/85 px-4 py-3 backdrop-blur-md">
              <div className="text-[10px] tracking-[0.2em] text-[#F5EFE6]/60 uppercase">
                Evening Service
              </div>
              <div className="mt-0.5 text-xs text-[#FAF6F0]">{data.hours}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheric Numbers Strip */}
      <section className="border-y border-[#F5EFE6]/10 bg-[#14100E] px-6 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 sm:grid-cols-4">
          {data.stats.map((s, i) => (
            <div key={i} className="text-center">
              <div
                className="text-4xl font-medium"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: accent }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] tracking-[0.18em] text-[#F5EFE6]/60 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Menu with Hairline Course Dividers */}
      <section id="menu" className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: accent }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-[#FAF6F0] sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="mt-14 divide-y divide-[#F5EFE6]/10 border-y border-[#F5EFE6]/10">
          {data.offerings.map((dish) => (
            <div
              key={dish.id}
              className="grid grid-cols-1 items-center gap-6 py-7 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <img
                  src={dish.image || data.secondaryImage}
                  alt={dish.title}
                  className="h-28 w-full object-cover opacity-90"
                />
              </div>
              <div className="md:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] tracking-[0.2em] text-[#F5EFE6]/50 uppercase">
                    {dish.subtitle || dish.badge}
                  </span>
                  {dish.meta && (
                    <span className="text-[10px] italic" style={{ color: accent }}>
                      · {dish.meta}
                    </span>
                  )}
                </div>
                <h3
                  className="mt-1 text-2xl font-medium text-[#FAF6F0]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {dish.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE6]/65">
                  {dish.description}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <span
                  className="text-2xl font-medium"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: accent }}
                >
                  {dish.price || "Market"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy & Press */}
      <section id="philosophy" className="border-y border-[#F5EFE6]/10 bg-[#14100E] px-6 py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <img
            src={data.secondaryImage || data.heroImage}
            alt={data.aboutHeadline}
            className="h-96 w-full object-cover"
          />
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: accent }}>
              {data.aboutLabel}
            </p>
            <h2
              className="mt-3 text-4xl font-medium text-[#FAF6F0]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F5EFE6]/70">
              {data.aboutDescription}
            </p>
            <div className="mt-8 space-y-5 border-t border-[#F5EFE6]/10 pt-6">
              {data.testimonials.map((t) => (
                <blockquote key={t.id}>
                  <p
                    className="text-xl italic text-[#FAF6F0]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-1 text-[11px] tracking-widest text-[#F5EFE6]/50 uppercase">
                    — {t.author}, {t.company || t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tasting Experiences */}
      <section id="experiences" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: accent }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-4xl font-medium text-[#FAF6F0] sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between border p-8"
              style={{
                borderColor: tier.highlighted ? accent : "rgba(245,239,230,0.12)",
                backgroundColor: tier.highlighted ? "#17120F" : "transparent",
              }}
            >
              <div>
                <h3
                  className="text-2xl font-medium text-[#FAF6F0]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {tier.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-light" style={{ color: accent }}>
                    {tier.price}
                  </span>
                  <span className="text-xs text-[#F5EFE6]/50">{tier.period}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#F5EFE6]/65">
                  {tier.description}
                </p>
                <ul className="mt-6 space-y-2 border-t border-[#F5EFE6]/10 pt-5 text-xs text-[#F5EFE6]/80">
                  {tier.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Sparkles className="h-3 w-3 shrink-0" style={{ color: accent }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#reserve"
                className="mt-8 block border py-3 text-center text-[11px] font-semibold tracking-[0.18em] uppercase transition"
                style={{
                  backgroundColor: tier.highlighted ? accent : "transparent",
                  borderColor: accent,
                  color: tier.highlighted ? "#0D0B0A" : accent,
                }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Reservations */}
      <footer id="reserve" className="border-t border-[#F5EFE6]/10 bg-[#110E0C] px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2
            className="text-4xl font-medium text-[#FAF6F0] sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.ctaHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-[#F5EFE6]/65">
            {data.ctaSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-[#F5EFE6]/80">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" style={{ color: accent }} /> {data.address}</span>
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" style={{ color: accent }} /> {data.phone}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" style={{ color: accent }} /> {data.hours}</span>
          </div>
          <div className="mt-10 border-t border-[#F5EFE6]/10 pt-6 text-[11px] text-[#F5EFE6]/40">
            © {new Date().getFullYear()} {data.businessName} · {data.email}
          </div>
        </div>
      </footer>
    </div>
  );
}
