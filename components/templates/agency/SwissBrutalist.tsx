"use client";

import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  EmailLink,
  FaqSection,
  MobileMenu,
  PhoneLink,
  ReviewsSection,
  SiteBase,
  StorySection,
  TemplateTheme,
  readable,
  solid,
} from "../shared";

const links = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#manifesto" },
  { label: "Scopes", href: "#scopes" },
  { label: "Contact", href: "#contact" },
];

export default function SwissBrutalist({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#C8FF00";
  const theme: TemplateTheme = {
    look: "bold",
    bg: "#F4F4F0",
    surface: "#FFFFFF",
    text: "#111111",
    muted: "#3F3F46",
    line: "#111111",
    accent,
    headingFont: "'Syne', sans-serif",
    headingClass: "text-xl font-extrabold uppercase sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.bg);

  return (
    <div
      className="min-h-screen break-words bg-[#F4F4F0] text-[#111111]"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* Swiss Grid Header */}
      <header className="relative z-40 border-b-2 border-[#111111] bg-[#F4F4F0]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-xl font-extrabold tracking-tight uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-7 text-xs font-bold tracking-wider uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center border-2 border-[#111111] px-4 py-1.5 text-xs font-bold uppercase transition hover:bg-[#111111] hover:text-white"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Oversized Swiss Typography Hero */}
      <section className="mx-auto max-w-6xl border-x-2 border-[#111111] px-6 py-16 lg:py-24">
        <div className="inline-block border border-[#111111] bg-white px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
          {data.heroBadge}
        </div>
        <h1
          className="mt-6 leading-[0.94] font-extrabold tracking-tight uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.heroHeadline}
        </h1>

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t-2 border-[#111111] pt-8 lg:grid-cols-12">
          <p className="text-base leading-relaxed text-zinc-700 lg:col-span-7">
            {data.heroSubheadline}
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#111111] px-6 py-3.5 text-xs font-bold text-white uppercase transition hover:opacity-90"
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center border-2 border-[#111111] px-6 py-3.5 text-xs font-bold uppercase"
              style={solid(accent, "dark")}
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="border-y-2 border-[#111111] bg-[#111111] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/20 sm:grid-cols-4 sm:divide-y-0">
          {data.stats.map((s, idx) => (
            <div key={idx} className="p-6">
              <div
                className="text-xl font-extrabold lg:text-4xl"
                style={{ fontFamily: "'Syne', sans-serif", color: readable(accent, "#111111") }}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Numbered Case Study Index */}
      <section id="work" className="mx-auto max-w-6xl border-x-2 border-[#111111]">
        <div className="border-b-2 border-[#111111] p-8">
          <span className="text-xs font-bold tracking-widest uppercase">{data.offeringsLabel}</span>
          <h2
            className="mt-2 text-xl font-extrabold uppercase sm:text-4xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {data.offeringsHeadline}
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y-2 divide-[#111111] md:grid-cols-2 md:divide-x-2">
          {data.offerings.map((work, idx) => (
            <div key={work.id} className="group flex flex-col justify-between bg-[#F4F4F0] p-6 transition hover:bg-white">
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase">
                  <span>0{idx + 1} / {work.badge || "CASE"}</span>
                  <span
                    className="border border-[#111111] px-2 py-0.5 text-[11px]"
                    style={solid(accent, "dark")}
                  >
                    {work.meta || work.subtitle}
                  </span>
                </div>
                <div className="mt-4 overflow-hidden border-2 border-[#111111]">
                  <img
                    src={work.image || data.heroImage}
                    alt={work.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3
                  className="mt-5 text-lg font-extrabold lg:text-2xl uppercase"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {work.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{work.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StorySection data={data} theme={theme} id="manifesto" image />

      {/* Scopes / Pricing */}
      <section id="scopes" className="border-t-2 border-[#111111] bg-white">
        <div className="mx-auto max-w-6xl border-x-2 border-[#111111]">
          <div className="border-b-2 border-[#111111] p-8">
            <span className="text-xs font-bold tracking-widest uppercase">{data.pricingLabel}</span>
            <h2
              className="mt-2 text-xl font-extrabold uppercase sm:text-4xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {data.pricingHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y-2 divide-[#111111] md:grid-cols-3 md:divide-x-2 md:divide-y-0">
            {data.pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between p-7"
                style={tier.highlighted ? solid(accent) : { backgroundColor: "#FFFFFF", color: "#111111" }}
              >
                <div>
                  <h3 className="text-sm font-extrabold uppercase">{tier.name}</h3>
                  <div className="mt-3 text-2xl font-extrabold lg:text-3xl" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {tier.price}
                    <span className="text-xs font-medium opacity-90"> {tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs opacity-90">{tier.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-[#111111]/20 pt-4 text-xs">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 font-medium">
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#contact"
                  className="mt-7 block border-2 border-[#111111] bg-[#111111] min-h-11 py-3.5 text-center text-xs font-bold text-white uppercase hover:bg-white hover:text-[#111111]"
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />

      {/* Footer */}
      <footer id="contact" className="border-t-2 border-[#111111] bg-[#111111] px-6 py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2
              className="text-xl font-extrabold uppercase sm:text-4xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {data.ctaHeadline}
            </h2>
            <p className="mt-3 max-w-lg text-sm text-zinc-400">{data.ctaSubheadline}</p>
          </div>
          <div className="space-y-1 text-sm text-zinc-300 md:text-right">
            <div className="font-bold text-white"><EmailLink email={data.email} /></div>
            <div><PhoneLink phone={data.phone} /></div>
            <div className="text-zinc-400">{data.address}</div>
          </div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} show={["hours"]} />
    </div>
  );
}
