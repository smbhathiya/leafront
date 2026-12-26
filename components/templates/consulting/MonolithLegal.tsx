"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TemplateTheme, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { ItemLink, SiteLink } from "../site/context";
import { ListRows } from "../site/lists";
import { PhotoBand, QuoteBand } from "../site/bands";
import { HeaderSide } from "../site/headers";
import { FooterLine } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSide,
  footer: FooterLine,
  list: ListRows,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactDirect,
  intro: "columns",
  side: true,
};

export default function MonolithLegal({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#18181B";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#F3F2EE",
    surface: "#E7E5DF",
    text: "#18181B",
    muted: "#52525B",
    line: "#C9C7C0",
    accent,
    headingFont: "'Instrument Serif', serif",
    headingClass: "text-4xl sm:text-5xl",
    width: "max-w-5xl",
  };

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
      navClass="text-[13px]"
      layout={layout}
      home={
        <>
          {/* Refined Swiss Editorial Hero */}
          <section className="mx-auto max-w-5xl px-6 py-20">
            <p className="text-xs tracking-widest text-zinc-600 uppercase">{data.heroBadge}</p>
            <h1
              className="mt-5 max-w-4xl text-5xl leading-[1.03] text-zinc-950 sm:text-7xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-600">{data.heroSubheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SiteLink
                to="primary"
                className="inline-flex items-center gap-2 px-6 min-h-11 py-3 text-xs font-semibold"
                style={solid(accent)}
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </SiteLink>
              <SiteLink
                to="secondary"
                className="inline-flex items-center border border-zinc-900/25 px-6 min-h-11 py-3 text-xs font-semibold text-zinc-900"
              >
                {data.secondaryCta}
              </SiteLink>
            </div>
          </section>
          {/* Numbered Practice Pillars */}
          <section className="border-y border-zinc-900/15 bg-white px-6 py-20">
            <div className="mx-auto max-w-5xl">
              <p className="text-xs tracking-widest text-zinc-600 uppercase">{data.offeringsLabel}</p>
              <h2
                className="mt-2 text-4xl text-zinc-950"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {data.offeringsHeadline}
              </h2>
              <div className="mt-12 divide-y divide-zinc-900/15 border-t border-zinc-900/15">
                {data.offerings.map((item, idx) => (
                  <div key={item.id} className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12">
                    <div className="font-mono text-xs text-zinc-600 md:col-span-2">0{idx + 1}</div>
                    <div className="md:col-span-4">
                      <h3
                        className="text-2xl text-zinc-950"
                        style={{ fontFamily: "'Instrument Serif', serif" }}
                      >
                        <ItemLink item={item}>{item.title}</ItemLink>
                      </h3>
                      <div className="text-xs text-zinc-600">{item.subtitle}</div>
                    </div>
                    <div className="text-sm leading-relaxed text-zinc-600 md:col-span-6">
                      {item.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <QuoteBand />
          <PhotoBand />
        </>
      }
    />
  );
}
