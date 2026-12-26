"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TemplateTheme, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListCatalog, ListRows } from "../site/lists";
import { PhotoBand, StatementBand } from "../site/bands";
import { HeaderSide } from "../site/headers";
import { FooterCells } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSide,
  footer: FooterCells,
  list: ListCatalog,
  detail: DetailFeature,
  plans: PlansSheet,
  about: AboutLetter,
  contact: ContactDirect,
  intro: "columns",
  side: true,
};

export default function ArchMonograph({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#292524";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FAF9F6",
    surface: "#F0EDE6",
    text: "#1C1917",
    muted: "#57534E",
    line: "#D6D3D1",
    accent,
    headingFont: "'Space Grotesk', sans-serif",
    headingClass: "text-3xl font-semibold sm:text-4xl",
    width: "max-w-6xl",
  };

  return (
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      font="'Inter', sans-serif"
      logo={
        <span
          className="text-base font-bold tracking-[0.18em] uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          {/* Split Blueprint Hero */}
          <section className="mx-auto max-w-6xl border-x border-stone-300">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between border-b border-stone-300 p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-12">
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-stone-600 uppercase">
                    {data.heroBadge}
                  </p>
                  <h1
                    className="mt-6 text-4xl leading-[1.06] font-semibold tracking-tight text-stone-950 sm:text-6xl lg:text-5xl xl:text-6xl"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {data.heroHeadline}
                  </h1>
                  <p className="mt-5 text-sm leading-relaxed text-stone-600">
                    {data.heroSubheadline}
                  </p>
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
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
                    className="inline-flex items-center border border-stone-400 px-6 min-h-11 py-3 text-xs font-semibold text-stone-900 hover:bg-stone-200/50"
                  >
                    {data.secondaryCta}
                  </SiteLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <img
                  src={data.heroImage}
                  alt={data.businessName}
                  className="h-80 w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </section>
          <ListRows heading />
          <PhotoBand />
          <StatementBand />
        </>
      }
    />
  );
}
