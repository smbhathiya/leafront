"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  PhoneLink,
  SiteBase,
  TemplateTheme,
  solid,
} from "../shared";

const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Philosophy", href: "#story" },
  { label: "Plans", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function IvoryEditorial({ data }: { data: BusinessData }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const accent = data.accentColor || "#18181B";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#F9F8F4",
    surface: "#EFECE4",
    text: "#18181B",
    muted: "#52525B",
    line: "#D5D2C8",
    accent,
    headingFont: "'Instrument Serif', serif",
    headingClass: "text-4xl sm:text-5xl",
    width: "max-w-6xl",
  };
  const activeOffering = data.offerings[selectedIdx] || data.offerings[0];

  return (
    <div
      className="min-h-screen break-words bg-[#F9F8F4] text-[#18181B]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Editorial Header */}
      <header className="relative z-40 border-b border-zinc-900/10 bg-[#F9F8F4]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span
            className="text-2xl tracking-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {data.businessName}
          </span>
          <nav className="hidden items-center gap-8 text-xs font-medium text-zinc-600 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-zinc-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-medium transition hover:opacity-85"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Asymmetrical Editorial Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-widest text-zinc-600 uppercase">
              {data.heroBadge}
            </p>
            <h1
              className="mt-4 text-5xl leading-[1.02] tracking-tight text-zinc-950 sm:text-7xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {data.heroHeadline}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-zinc-600">{data.heroSubheadline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 rounded-full px-5 min-h-11 py-2.5 text-xs font-semibold"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center rounded-full border border-zinc-900/20 px-5 min-h-11 py-2.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-900/5"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Full-bleed Framed Visual + Crisp Metrics Strip */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-zinc-900/10 bg-[#EFECE4]">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-72 w-full object-cover sm:h-[420px]"
          />
          <div className="grid grid-cols-2 divide-y divide-zinc-900/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {data.stats.map((s, idx) => (
              <div key={idx} className="p-6">
                <div
                  className="text-3xl text-zinc-950 sm:text-4xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-zinc-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Capability Inspector */}
      <section id="capabilities" className="border-t border-zinc-900/10 bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-widest text-zinc-600 uppercase">
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 max-w-2xl text-4xl text-zinc-950 sm:text-5xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {data.offeringsHeadline}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {data.offerings.map((item, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full rounded-2xl border p-5 text-left transition ${
                      active
                        ? "border-zinc-950 bg-[#F9F8F4]"
                        : "border-transparent hover:bg-zinc-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-zinc-950">{item.title}</span>
                      <span className="text-[11px] text-zinc-600">{item.meta || item.badge}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {activeOffering && (
              <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-900/10 bg-[#F9F8F4] p-6 lg:col-span-7">
                <img
                  src={activeOffering.image || data.secondaryImage}
                  alt={activeOffering.title}
                  className="h-64 w-full rounded-2xl object-cover"
                />
                <div className="mt-6">
                  <span className="text-xs font-semibold uppercase text-zinc-600">
                    {activeOffering.subtitle || activeOffering.badge}
                  </span>
                  <h3
                    className="mt-1 text-3xl text-zinc-950"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {activeOffering.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {activeOffering.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Philosophy & Quotes */}
      <section id="story" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-zinc-600 uppercase">
              {data.aboutLabel}
            </p>
            <h2
              className="mt-2 text-4xl leading-tight text-zinc-950"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">{data.aboutDescription}</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {data.testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-900/10 bg-white p-6"
              >
                <p
                  className="text-xl leading-snug text-zinc-900"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-zinc-900/10 pt-4 text-xs">
                  <div className="font-semibold text-zinc-950">{t.author}</div>
                  <div className="text-zinc-600">
                    {t.role}{t.company ? `, ${t.company}` : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-zinc-900/10 bg-[#EFECE4]/60 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-zinc-600 uppercase">
                {data.pricingLabel}
              </p>
              <h2
                className="mt-2 text-4xl text-zinc-950 sm:text-5xl"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {data.pricingHeadline}
              </h2>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl border p-8 ${
                  tier.highlighted
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-900/10 bg-white text-zinc-950"
                }`}
              >
                <div>
                  <h3 className="text-sm font-semibold tracking-wider uppercase">{tier.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span
                      className="text-5xl"
                      style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                      {tier.price}
                    </span>
                    <span className="text-xs opacity-60">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs opacity-75">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-current/15 pt-5 text-xs">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`mt-8 block w-full rounded-full min-h-11 py-3.5 text-center text-xs font-semibold transition ${
                    tier.highlighted
                      ? "bg-[#F9F8F4] text-zinc-950 hover:bg-white"
                      : "bg-zinc-950 text-white hover:bg-zinc-800"
                  }`}
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="contact" className="border-t border-zinc-900/10 bg-[#F9F8F4] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2
                className="text-4xl text-zinc-950 sm:text-5xl"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {data.ctaHeadline}
              </h2>
              <p className="mt-2 max-w-lg text-sm text-zinc-600">{data.ctaSubheadline}</p>
            </div>
            <div className="space-y-1.5 text-sm text-zinc-700">
              <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> <EmailLink email={data.email} /></div>
              <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> <PhoneLink phone={data.phone} /></div>
              <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {data.address}</div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-zinc-900/10 pt-6 text-xs text-zinc-600 sm:flex-row">
            <span>© {new Date().getFullYear()} {data.businessName}</span>
            <span>{data.hours}</span>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
