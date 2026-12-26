"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroIndex } from "../site/heroes";
import { ListMosaic } from "../site/lists";
import { ActionBand, StoryBand } from "../site/bands";
import { HeaderCells } from "../site/headers";
import { FooterColumns } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutSpread } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderCells,
  footer: FooterColumns,
  list: ListMosaic,
  detail: DetailSplit,
  plans: PlansSheet,
  about: AboutSpread,
  contact: ContactPhoto,
  intro: "band",
};

export default function MakerWorkshop({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#2563EB";
  const theme: TemplateTheme = {
    look: "bold",
    bg: "#FFFFFF",
    surface: "#F8FAFC",
    text: "#0F172A",
    muted: "#475569",
    line: "#0F172A",
    accent,
    headingFont: "'Space Grotesk', sans-serif",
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
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] font-semibold"
      layout={layout}
      home={
        <>
          <HeroIndex />
          <StoryBand photo="hero" />
          <PlansSheet heading />
          <ActionBand />
        </>
      }
    />
  );
}
