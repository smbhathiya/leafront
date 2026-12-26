"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroTriptych } from "../site/heroes";
import { ListAlternating } from "../site/lists";
import { QuoteBand, StoryBand, VisitBand } from "../site/bands";
import { HeaderStacked } from "../site/headers";
import { FooterCentered } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderStacked,
  footer: FooterCentered,
  list: ListAlternating,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactPhoto,
  intro: "center",
};

export default function SolsticeStudio({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#B45309";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F6F1EA",
    surface: "#EFE7DB",
    text: "#2B2620",
    muted: "#5C5349",
    line: "#D8CDBD",
    accent,
    headingFont: "'Fraunces', serif",
    headingClass: "text-3xl font-medium sm:text-4xl",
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
          className="text-xl font-medium tracking-tight"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {data.businessName}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroTriptych />
          <StoryBand photo="hero" />
          <QuoteBand />
          <VisitBand />
        </>
      }
    />
  );
}
