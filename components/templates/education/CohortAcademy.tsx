"use client";

import React from "react";
import { ArrowRight, Check, GraduationCap, Sparkles } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function CohortAcademy({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#818CF8";

  return (
    <div
      className="min-h-screen bg-[#0B0A1A] text-indigo-50"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0A1A]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" style={{ color: accent }} />
            <span
              className="text-base font-bold tracking-tight text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-indigo-200/70 md:flex">
            <a href="#syllabus" className="hover:text-white">Syllabus</a>
            <a href="#outcomes" className="hover:text-white">Outcomes</a>
            <a href="#tuition" className="hover:text-white">Tuition</a>
          </nav>
          <a
            href="#tuition"
            className="rounded-full px-4 py-2 text-xs font-semibold text-zinc-950"
            style={{ backgroundColor: "#F59E0B" }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Cohort Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            {data.heroBadge}
          </div>
          <h1
            className="mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-6xl"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-indigo-200/75 sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <a
              href="#tuition"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-xs font-bold text-zinc-950 shadow-lg"
              style={{ backgroundColor: "#F59E0B" }}
            >
              {data.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#syllabus"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              {data.secondaryCta}
            </a>
          </div>

          {/* Outcomes Strip */}
          <div id="outcomes" className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.stats.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-white/10 bg-[#151330]/80 p-5">
                <div className="text-2xl font-extrabold text-white sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs text-indigo-200/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Syllabus */}
      <section id="syllabus" className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accent }}>
          {data.offeringsLabel}
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-white sm:text-4xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {data.offeringsHeadline}
        </h2>
        <div className="mt-10 space-y-4">
          {data.offerings.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#151330]/60 p-6 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5 text-xs">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-semibold text-white"
                    style={{ backgroundColor: `${accent}33`, color: accent }}
                  >
                    {mod.badge}
                  </span>
                  <span className="text-indigo-200/60">{mod.subtitle}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">{mod.title}</h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-indigo-200/75">
                  {mod.description}
                </p>
              </div>
              {mod.meta && (
                <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-amber-300">
                  {mod.meta}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tuition */}
      <section id="tuition" className="border-y border-white/10 bg-[#100E24] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accent }}>
              {data.pricingLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-white sm:text-4xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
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
                  borderColor: tier.highlighted ? "#F59E0B" : "rgba(255,255,255,0.1)",
                  backgroundColor: tier.highlighted ? "#19163A" : "#0B0A1A",
                }}
              >
                <div>
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  <div className="mt-3 text-4xl font-extrabold text-white">
                    {tier.price} <span className="text-xs font-normal text-indigo-200/60">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-indigo-200/70">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 text-xs text-indigo-100">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#footer"
                  className="mt-7 block rounded-xl py-3 text-center text-xs font-bold"
                  style={{
                    backgroundColor: tier.highlighted ? "#F59E0B" : "rgba(255,255,255,0.1)",
                    color: tier.highlighted ? "#0B0A1A" : "#ffffff",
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
      <footer id="footer" className="mx-auto max-w-6xl px-6 py-14 text-xs text-indigo-200/60">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <span>© {new Date().getFullYear()} {data.businessName} · {data.address}</span>
          <span>{data.email}</span>
        </div>
      </footer>
    </div>
  );
}
