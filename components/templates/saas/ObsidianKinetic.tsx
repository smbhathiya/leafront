"use client";

import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown, Sparkles, Terminal, Zap, Mail, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function ObsidianKinetic({ data }: { data: BusinessData }) {
  const [openFaq, setOpenFaq] = useState<string | null>(data.faqs[0]?.id || null);
  const accent = data.accentColor || "#8B5CF6";

  return (
    <div
      className="min-h-screen bg-[#07080D] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Floating Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#07080D]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black text-white shadow-lg"
              style={{ backgroundColor: accent }}
            >
              {data.logoText.slice(0, 1)}
            </span>
            <span
              className="text-sm font-bold tracking-wider uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.logoText}
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex">
            <a href="#features" className="transition hover:text-white">Platform</a>
            <a href="#about" className="transition hover:text-white">Architecture</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            {data.primaryCta}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero with Luminous Mesh & Floating Command UI */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: `radial-gradient(circle, ${accent}, #22D3EE)` }}
        />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
            {data.heroBadge}
          </div>

          <h1
            className="mx-auto max-w-4xl bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:leading-[1.08]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {data.heroSubheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:brightness-110"
              style={{
                backgroundColor: accent,
                boxShadow: `0 10px 35px -10px ${accent}`,
              }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-md transition hover:border-white/30"
            >
              <Terminal className="h-4 w-4 text-zinc-400" />
              {data.secondaryCta}
            </a>
          </div>

          {/* Interactive Glass Product Frame */}
          <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-2 shadow-2xl backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0D16]">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-64 w-full object-cover opacity-70 sm:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/40 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">
                {data.stats.map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/10 bg-black/50 p-3.5 text-left backdrop-blur-md"
                  >
                    <div
                      className="text-xl font-bold text-white sm:text-2xl"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Capabilities */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          {data.offerings.map((item, idx) => {
            const spanClass = idx === 0 || idx === 3 ? "md:col-span-4" : "md:col-span-2";
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 transition hover:border-white/25 ${spanClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
                    style={{ backgroundColor: `${accent}22`, color: accent }}
                  >
                    {item.badge || "Feature"}
                  </span>
                  {item.meta && (
                    <span className="font-mono text-[11px] text-zinc-500">{item.meta}</span>
                  )}
                </div>

                <h3
                  className="mt-5 text-xl font-bold text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>

                {item.price && (
                  <div className="mt-4 font-mono text-sm font-semibold text-white">{item.price}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* About / Architecture Highlight */}
      <section id="about" className="border-y border-white/[0.07] bg-white/[0.02] px-6 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs font-semibold uppercase" style={{ color: accent }}>
              {data.aboutLabel}
            </span>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {data.aboutDescription}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {data.testimonials.map((t) => (
                <div key={t.id} className="rounded-xl border border-white/10 bg-[#0B0D14] p-4">
                  <p className="text-xs leading-relaxed text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-3 text-[11px] font-semibold text-white">{t.author}</div>
                  <div className="text-[10px] text-zinc-500">
                    {t.role}{t.company ? ` · ${t.company}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D14] p-2">
            <img
              src={data.secondaryImage || data.heroImage}
              alt={data.aboutHeadline}
              className="h-80 w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
            {data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="relative flex flex-col justify-between rounded-2xl border p-7 transition"
              style={{
                borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.1)",
                background: tier.highlighted
                  ? `linear-gradient(180deg, ${accent}18 0%, rgba(12,13,20,0.9) 100%)`
                  : "rgba(255,255,255,0.02)",
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  {tier.highlighted && (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: accent }}
                    >
                      Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                  <span className="text-xs text-zinc-500">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs text-zinc-400">{tier.description}</p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-zinc-300">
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
                className="mt-7 block w-full rounded-xl py-2.5 text-center text-xs font-semibold transition"
                style={{
                  backgroundColor: tier.highlighted ? accent : "rgba(255,255,255,0.08)",
                  color: "#ffffff",
                }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-12">
        <h3 className="text-center text-2xl font-bold text-white">Frequently Asked Questions</h3>
        <div className="mt-6 space-y-3">
          {data.faqs.map((faq) => {
            const open = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4"
              >
                <button
                  onClick={() => setOpenFaq(open ? null : faq.id)}
                  className="flex w-full items-center justify-between text-left text-sm font-semibold text-white"
                >
                  {faq.question}
                  <ChevronDown
                    className={`h-4 w-4 text-zinc-400 transition ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && <p className="mt-3 text-xs leading-relaxed text-zinc-400">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA & Footer */}
      <footer id="contact" className="mx-auto max-w-6xl px-6 pt-12 pb-16">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/15 p-10 text-center"
          style={{
            background: `linear-gradient(135deg, ${accent}25 0%, #0B0D16 60%)`,
          }}
        >
          <Zap className="mx-auto h-7 w-7" style={{ color: accent }} />
          <h2
            className="mt-4 text-3xl font-bold text-white sm:text-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.ctaHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300">{data.ctaSubheadline}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-6 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {data.email}</span>
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {data.phone}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {data.address}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} {data.businessName}. All rights reserved.</span>
          <span>{data.hours}</span>
        </div>
      </footer>
    </div>
  );
}
