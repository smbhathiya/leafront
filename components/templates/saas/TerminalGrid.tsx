"use client";

import React from "react";
import { ArrowRight, Check, Terminal } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";

export default function TerminalGrid({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#10B981";

  return (
    <div
      className="min-h-screen bg-[#0A0C0B] text-zinc-100"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Blueprint Header */}
      <header className="border-b border-white/10 bg-[#0A0C0B]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-sm font-bold">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
            <span>{data.logoText}</span>
            <span className="text-zinc-600">/v3</span>
          </div>
          <nav className="hidden items-center gap-6 font-mono text-xs text-zinc-400 md:flex">
            <a href="#modules" className="hover:text-white">01.MODULES</a>
            <a href="#specs" className="hover:text-white">02.SPECS</a>
            <a href="#pricing" className="hover:text-white">03.PRICING</a>
            <a href="#contact" className="hover:text-white">04.CONTACT</a>
          </nav>
          <a
            href="#pricing"
            className="rounded-md border px-3.5 py-1.5 font-mono text-xs font-semibold transition hover:brightness-110"
            style={{ borderColor: accent, color: accent }}
          >
            {data.primaryCta}
          </a>
        </div>
      </header>

      {/* Split Blueprint Hero with Live Code Panel */}
      <section className="mx-auto max-w-6xl border-x border-white/10 px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
              {data.heroBadge}
            </div>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {data.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-md px-5 py-3 font-mono text-xs font-bold text-zinc-950"
                style={{ backgroundColor: accent }}
              >
                {data.primaryCta}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#modules"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 font-mono text-xs text-zinc-300 hover:border-white/35"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0F1311] font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" style={{ color: accent }} />
                  client.ts
                </span>
                <span>STATUS: ONLINE</span>
              </div>
              <pre className="overflow-x-auto p-5 leading-relaxed text-zinc-300">
                <code>{`import { createClient } from "${data.logoText.toLowerCase()}";

const app = createClient({
  region: "global-edge",
  guardrails: true,
});

const res = await app.run({
  workflow: "${data.businessName.toLowerCase().replace(/\s+/g, "-")}",
  latencyTargetMs: 40,
});

console.log(res.status); // "200 OK"`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Telemetry Strip */}
      <section className="border-y border-white/10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/10 border-x border-white/10 sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, i) => (
            <div key={i} className="p-6">
              <div className="font-mono text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-500 uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules Structural Grid */}
      <section id="modules" className="mx-auto max-w-6xl border-x border-white/10">
        <div className="border-b border-white/10 p-8">
          <p className="font-mono text-xs uppercase" style={{ color: accent }}>
            {"// "}{data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-x">
          {data.offerings.map((item, idx) => (
            <div key={item.id} className="p-8 transition hover:bg-white/[0.02]">
              <div className="flex items-center justify-between font-mono text-xs">
                <span style={{ color: accent }}>0{idx + 1}</span>
                <span className="text-zinc-500">{item.meta || item.badge}</span>
              </div>
              <h3
                className="mt-4 text-xl font-bold text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specs & Social Proof */}
      <section id="specs" className="border-y border-white/10 bg-[#0D110F]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/10 border-x border-white/10 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="p-8 lg:p-10">
            <p className="font-mono text-xs uppercase" style={{ color: accent }}>
              {"// "}{data.aboutLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">{data.aboutDescription}</p>
          </div>
          <div className="divide-y divide-white/10">
            {data.testimonials.map((t) => (
              <div key={t.id} className="p-8">
                <p className="text-sm text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-3 font-mono text-xs text-zinc-500">
                  — {t.author}, {t.role} {t.company ? `@ ${t.company}` : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl border-x border-white/10">
        <div className="border-b border-white/10 p-8">
          <p className="font-mono text-xs uppercase" style={{ color: accent }}>
            {"// "}{data.pricingLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {data.pricingHeadline}
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {data.pricingTiers.map((tier) => (
            <div key={tier.id} className="flex flex-col justify-between p-8">
              <div>
                <div className="font-mono text-xs uppercase" style={{ color: tier.highlighted ? accent : "#a1a1aa" }}>
                  {tier.name}
                </div>
                <div className="mt-3 font-mono text-4xl font-bold text-white">
                  {tier.price}
                  <span className="text-xs font-normal text-zinc-500">{tier.period}</span>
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
                href="#contact"
                className="mt-8 block rounded-md border py-2.5 text-center font-mono text-xs font-semibold transition"
                style={{
                  backgroundColor: tier.highlighted ? accent : "transparent",
                  borderColor: tier.highlighted ? accent : "rgba(255,255,255,0.2)",
                  color: tier.highlighted ? "#0A0C0B" : "#ffffff",
                }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/10 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="font-mono text-sm font-bold text-white">{data.businessName}</div>
            <div className="mt-1 font-mono text-xs text-zinc-500">
              {data.email} · {data.phone} · {data.address}
            </div>
          </div>
          <div className="font-mono text-xs text-zinc-500">
            © {new Date().getFullYear()} {data.businessName}
          </div>
        </div>
      </footer>
    </div>
  );
}
