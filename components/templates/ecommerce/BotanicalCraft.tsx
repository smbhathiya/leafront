"use client";

import React from "react";
import { ArrowUpRight, Check, Leaf } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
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
  { label: "Apothecary", href: "#goods" },
  { label: "Ingredients", href: "#story" },
  { label: "Gift Sets", href: "#bundles" },
];

export default function BotanicalCraft({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#2D3A27";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F5F2EB",
    surface: "#E8E2D4",
    text: "#232A1F",
    muted: "#4F5A49",
    line: "#CFC9B9",
    accent,
    headingFont: "'Fraunces', serif",
    headingClass: "text-3xl font-medium sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#F5F2EB] text-[#232A1F]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Apothecary Header */}
      <header className="relative z-40 border-b border-[#232A1F]/10 bg-[#F5F2EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4" style={{ color: accent }} />
            <span
              className="text-xl font-medium"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {data.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-medium text-[#4F5A49] md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-[#232A1F]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#goods"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center rounded-full px-5 py-2 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Warm Botanical Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full border border-[#232A1F]/20 px-3.5 py-1 text-[11px] font-medium">
            {data.heroBadge}
          </span>
          <h1
            className="mt-5 text-4xl leading-[1.06] font-medium text-[#1A2117] sm:text-6xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.heroHeadline}
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#4F5A49] sm:text-base">
            {data.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#goods"
              className="inline-flex items-center gap-1.5 rounded-full px-6 min-h-11 py-3 text-xs font-semibold"
              style={solid(accent)}
            >
              {data.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#story"
              className="inline-flex items-center rounded-full border border-[#232A1F]/25 px-6 min-h-11 py-3 text-xs font-semibold"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <img
            src={data.heroImage}
            alt={data.businessName}
            className="h-80 w-full rounded-[32px] object-cover shadow-md sm:h-[420px]"
          />
        </div>
      </section>

      {/* Goods Grid */}
      <section id="goods" className="bg-[#E8E2D4]/70 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
            {data.offeringsLabel}
          </p>
          <h2
            className="mt-2 text-3xl font-medium text-[#1A2117] sm:text-4xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.offeringsHeadline}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.offerings.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-3xl bg-[#FAF8F3] p-4 shadow-sm">
                <img
                  src={item.image || data.secondaryImage}
                  alt={item.title}
                  className="h-48 w-full rounded-2xl object-cover"
                />
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#5A6754]">{item.badge}</span>
                  <span className="font-bold text-[#1A2117]">{item.price}</span>
                </div>
                <h3
                  className="mt-1 text-lg font-medium text-[#1A2117]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F5A49]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StorySection data={data} theme={theme} id="story" />

      {/* Gift Bundles */}
      <section id="bundles" className="mx-auto max-w-6xl px-6 py-20">
        <h2
          className="text-center text-3xl font-medium text-[#1A2117] sm:text-4xl"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {data.pricingHeadline}
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-3xl border border-[#232A1F]/15 p-7"
              style={tier.highlighted ? solid(accent, "dark") : { backgroundColor: "#FAF8F3", color: "#1A2117" }}
            >
              <div>
                <h3 className="text-xl font-medium" style={{ fontFamily: "'Fraunces', serif" }}>
                  {tier.name}
                </h3>
                <div className="mt-3 text-3xl font-bold">
                  {tier.price} <span className="text-xs font-normal opacity-75">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs opacity-80">{tier.description}</p>
                <ul className="mt-5 space-y-2 text-sm">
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
                className="mt-7 block rounded-full min-h-11 py-3.5 text-center text-xs font-semibold"
                style={{
                  backgroundColor: tier.highlighted ? "#F5F2EB" : accent,
                  color: tier.highlighted ? "#1A2117" : "#F5F2EB",
                }}
              >
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </section>

      <ReviewsSection data={data} theme={theme} />
      <FaqSection data={data} theme={theme} />
      <ContactSection data={data} theme={theme} />

      {/* Footer */}
      <footer className="border-t border-[#232A1F]/10 px-6 py-14 text-xs text-[#4F5A49]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row">
          <span>© {new Date().getFullYear()} {data.businessName} · {data.address}</span>
          <span><EmailLink email={data.email} /> · <PhoneLink phone={data.phone} /></span>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
