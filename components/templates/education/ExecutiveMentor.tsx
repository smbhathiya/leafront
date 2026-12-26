"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroBookend } from "../site/heroes";
import { ListAlternating, ListRows } from "../site/lists";
import { QuoteBand, StoryBand } from "../site/bands";
import { HeaderStacked } from "../site/headers";
import { FooterCentered } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderStacked,
  footer: FooterCentered,
  list: ListAlternating,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutPortrait,
  contact: ContactSplit,
  intro: "left",
};

export default function ExecutiveMentor({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#C2410C";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FAF8F5",
    surface: "#FFFFFF",
    text: "#1C1917",
    muted: "#57534E",
    line: "#D9D4CC",
    accent,
    headingFont: "'Fraunces', serif",
    headingClass: "text-3xl font-medium sm:text-4xl",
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
          className="text-xl font-medium"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {data.businessName}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroBookend />
          <QuoteBand />
          <ListRows heading />
          <StoryBand flip />
        </>
      }
    />
  );
}
