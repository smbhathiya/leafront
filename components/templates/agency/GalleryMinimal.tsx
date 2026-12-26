"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { ListStrip } from "../site/lists";
import { QuoteBand, StoryBand } from "../site/bands";
import { HeaderOverlay } from "../site/headers";
import { FooterLine } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactColumn } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderOverlay,
  footer: FooterLine,
  list: ListStrip,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactColumn,
  intro: "left",
};

export default function GalleryMinimal({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#0F172A";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FFFFFF",
    surface: "#F8FAFC",
    text: "#0F172A",
    muted: "#475569",
    line: "#CBD5E1",
    accent,
    headingFont: "'Playfair Display', serif",
    headingClass: "text-3xl sm:text-4xl",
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
          className="text-xl font-medium tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {data.businessName}
        </span>
      }
      navClass="text-[13px]"
      layout={layout}
      home={
        <>
          {/* Gallery Hero */}
          <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
            <p className="text-xs tracking-widest text-slate-600 uppercase">{data.heroBadge}</p>
            <h1
              className="mt-5 max-w-4xl text-5xl leading-[1.06] font-normal text-slate-950 sm:text-7xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {data.heroHeadline}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
              {data.heroSubheadline}
            </p>

            <div className="mt-12 overflow-hidden bg-slate-100">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-80 w-full object-cover sm:h-[460px]"
              />
            </div>
          </section>
          <ListStrip heading />
          <StoryBand flip />
          <QuoteBand index={1} />
        </>
      }
    />
  );
}
