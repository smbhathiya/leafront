"use client";

import React from "react";
import { Leaf } from "lucide-react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroMosaic } from "../site/heroes";
import { ListFeature, ListStrip } from "../site/lists";
import { QuoteBand, StoryBand } from "../site/bands";
import { HeaderBar } from "../site/headers";
import { FooterInvite } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansCards } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderBar,
  footer: FooterInvite,
  list: ListFeature,
  detail: DetailFeature,
  plans: PlansCards,
  about: AboutPortrait,
  contact: ContactPhoto,
  intro: "band",
};

export default function BotanicalCraft({ data, path }: TemplateProps) {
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

  return (
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      font="'Inter', sans-serif"
      logo={
        <div className="flex items-center gap-2">
          <Leaf className="h-4 w-4" style={{ color: accent }} />
          <span
            className="text-xl font-medium"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.businessName}
          </span>
        </div>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroMosaic />
          <StoryBand />
          <ListStrip heading />
          <QuoteBand />
        </>
      }
    />
  );
}
