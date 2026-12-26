"use client";

import React from "react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { BusinessData } from "../../../lib/templates/types";
import {
  ContactSection,
  EmailLink,
  FaqSection,
  MobileMenu,
  ReviewsSection,
  SiteBase,
  TemplateTheme,
  readable,
  solid,
} from "../shared";

const links = [
  { label: "Collection", href: "#collection" },
  { label: "Craft", href: "#craft" },
  { label: "Curated Sets", href: "#sets" },
];

export default function AtelierFlagship({ data }: { data: BusinessData }) {
  const accent = data.accentColor || "#1C1917";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FBFBF9",
    surface: "#F1EFEA",
    text: "#1C1917",
    muted: "#57534E",
    line: "#D6D3CB",
    accent,
    headingFont: "'Playfair Display', serif",
    headingClass: "text-3xl sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <div
      className="min-h-screen break-words bg-[#FBFBF9] text-[#1C1917]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Flagship Nav */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#FBFBF9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span
            className="text-xl tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.logoText}
          </span>
          <nav className="hidden items-center gap-8 text-xs tracking-wider text-stone-600 uppercase md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-3 hover:text-stone-950">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#collection"
              className="hidden shrink-0 whitespace-nowrap md:inline-flex md:min-h-10 md:items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
              style={{ color: accentText }}
            >
              <ShoppingBag className="h-4 w-4" />
              Shop
            </a>
            <MobileMenu theme={theme} links={links} cta={{ label: data.primaryCta, href: "#contact" }} />
          </div>
        </div>
      </header>

      {/* Editorial Lookbook Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.22em] text-stone-600 uppercase">{data.heroBadge}</p>
            <h1
              className="mt-4 text-5xl leading-[1.04] font-normal text-stone-950 sm:text-6xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-stone-600">{data.heroSubheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#craft"
                className="inline-flex items-center border border-stone-300 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-stone-800 uppercase"
              >
                {data.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <img
              src={data.heroImage}
              alt={data.businessName}
              className="h-80 w-full object-cover sm:h-[480px]"
            />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section id="collection" className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between border-b border-stone-200 pb-4">
          <div>
            <p className="text-[11px] tracking-[0.2em] text-stone-600 uppercase">
              {data.offeringsLabel}
            </p>
            <h2
              className="mt-1 text-3xl text-stone-950 sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.offeringsHeadline}
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.offerings.map((product) => (
            <div key={product.id} className="group">
              <div className="relative overflow-hidden bg-[#F1EFEA]">
                <img
                  src={product.image || data.secondaryImage}
                  alt={product.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-stone-900 uppercase">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-stone-950">{product.title}</h3>
                  <p className="text-xs text-stone-600">{product.subtitle}</p>
                </div>
                <span className="text-sm font-semibold text-stone-950">{product.price}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{product.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Craft & Guarantees */}
      <section id="craft" className="border-y border-stone-200 bg-[#F1EFEA] px-6 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.2em] text-stone-600 uppercase">{data.aboutLabel}</p>
            <h2
              className="mt-2 text-4xl text-stone-950"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.aboutHeadline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">{data.aboutDescription}</p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {data.stats.map((s, i) => (
                <div key={i}>
                  <div
                    className="text-2xl text-stone-950"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-[11px] text-stone-600">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src={data.secondaryImage || data.heroImage}
              alt={data.aboutHeadline}
              className="h-80 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Curated Sets */}
      <section id="sets" className="mx-auto max-w-6xl px-6 py-20">
        <h2
          className="text-3xl text-stone-950 sm:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {data.pricingHeadline}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.pricingTiers.map((tier) => (
            <div key={tier.id} className="flex flex-col justify-between border border-stone-200 bg-white p-7">
              <div>
                <h3 className="text-xs font-semibold tracking-widest text-stone-600 uppercase">
                  {tier.name}
                </h3>
                <div className="mt-3 text-3xl text-stone-950" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {tier.price} <span className="text-xs text-stone-600">{tier.period}</span>
                </div>
                <p className="mt-2 text-xs text-stone-600">{tier.description}</p>
                <ul className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-700">
                  {tier.features.map((f, i) => (
                    <li key={i}>— {f}</li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-7 block min-h-11 py-3.5 text-center text-xs font-semibold tracking-widest uppercase"
                style={solid(accent)}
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
      <footer className="border-t border-stone-200 px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-lg tracking-[0.2em] uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
              {data.logoText}
            </div>
            <div className="text-xs text-stone-600">{data.address}</div>
          </div>
          <div className="text-xs text-stone-600"><EmailLink email={data.email} /> · {data.hours}</div>
        </div>
      </footer>

      <SiteBase data={data} theme={theme} />
    </div>
  );
}
