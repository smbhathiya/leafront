"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroStage } from "../site/heroes";
import { ListCatalog } from "../site/lists";
import { StoryBand } from "../site/bands";
import { HeaderFloating } from "../site/headers";
import { FooterInvite } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderFloating,
  footer: FooterInvite,
  list: ListCatalog,
  detail: DetailSplit,
  plans: PlansSheet,
  about: AboutNumbers,
  contact: ContactPhoto,
  intro: "left",
};

export default function PrecisionDental({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#0284C7";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#FFFFFF",
    surface: "#F0F9FF",
    text: "#0F172A",
    muted: "#475569",
    line: "#CBD5E1",
    accent,
    headingFont: "'Outfit', sans-serif",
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
        <span
          className="text-lg font-bold tracking-tight text-slate-950"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.businessName}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroStage />
          <ListCatalog heading />
          <StoryBand flip />
          <PlansSheet heading />
        </>
      }
    />
  );
}
