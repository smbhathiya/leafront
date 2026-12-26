"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroCover } from "../site/heroes";
import { ListAlternating, ListStrip } from "../site/lists";
import { StatementBand, VisitBand } from "../site/bands";
import { HeaderSplit } from "../site/headers";
import { FooterCentered } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSplit,
  footer: FooterCentered,
  list: ListStrip,
  detail: DetailFeature,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactPhoto,
  intro: "center",
};

export default function SanctuaryResort({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#9C6644";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#F8F5F0",
    surface: "#EDE6DC",
    text: "#2B211A",
    muted: "#5F4F44",
    line: "#D6CABB",
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-6xl",
  };

  return (
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      font="'DM Sans', sans-serif"
      logo={
        <span
          className="text-2xl tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] tracking-wider uppercase"
      layout={layout}
      home={
        <>
          <HeroCover />
          <StatementBand />
          <ListAlternating heading limit={2} />
          <VisitBand />
        </>
      }
    />
  );
}
