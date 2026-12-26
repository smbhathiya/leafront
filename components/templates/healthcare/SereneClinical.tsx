"use client";

import React from "react";
import { HeartPulse } from "lucide-react";
import { TemplateTheme, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroMosaic } from "../site/heroes";
import { ListPinned } from "../site/lists";
import { QuoteBand, VisitBand } from "../site/bands";
import { HeaderUtility } from "../site/headers";
import { FooterColumns } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansCards } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderUtility,
  footer: FooterColumns,
  list: ListPinned,
  detail: DetailFeature,
  plans: PlansCards,
  about: AboutPortrait,
  contact: ContactSplit,
  intro: "band",
};

export default function SereneClinical({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#0F766E";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F6FAF9",
    surface: "#E6F2F0",
    text: "#132A28",
    muted: "#41605C",
    line: "#C5DAD6",
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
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
          <div
            className="flex h-8 w-8 items-center justify-center rounded-xl"
            style={solid(accent)}
          >
            <HeartPulse className="h-4 w-4" />
          </div>
          <span
            className="text-base font-bold tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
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
          <VisitBand />
          <ListPinned heading />
          <QuoteBand />
        </>
      }
    />
  );
}
