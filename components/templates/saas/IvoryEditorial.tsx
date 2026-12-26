"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { TemplateTheme, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { ItemLink, SiteLink } from "../site/context";
import { ListAlternating } from "../site/lists";
import { QuoteBand, StatementBand } from "../site/bands";
import { HeaderStacked } from "../site/headers";
import { FooterInvite } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderStacked,
  footer: FooterInvite,
  list: ListAlternating,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactDirect,
  intro: "left",
};

export default function IvoryEditorial({ data, path }: TemplateProps) {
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
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      font="'Inter', sans-serif"
      logo={
        <span
          className="text-2xl tracking-tight"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {data.businessName}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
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
                  <SiteLink
                    to="primary"
                    className="inline-flex items-center gap-1.5 rounded-full px-5 min-h-11 py-2.5 text-xs font-semibold"
                    style={solid(accent)}
                  >
                    {data.primaryCta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </SiteLink>
                  <SiteLink
                    to="secondary"
                    className="inline-flex items-center rounded-full border border-zinc-900/20 px-5 min-h-11 py-2.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-900/5"
                  >
                    {data.secondaryCta}
                  </SiteLink>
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
          <section className="border-t border-zinc-900/10 bg-white px-6 py-20">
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
                        <ItemLink item={activeOffering}>{activeOffering.title}</ItemLink>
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
          <StatementBand />
          <QuoteBand />
        </>
      }
    />
  );
}
