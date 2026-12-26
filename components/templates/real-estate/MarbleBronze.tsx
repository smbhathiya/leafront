"use client";

import React from "react";
import { Palette, TemplateTheme, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroCover } from "../site/heroes";
import { ListAlternating } from "../site/lists";
import { QuoteBand, StatementBand } from "../site/bands";
import { HeaderSplit } from "../site/headers";
import { FooterWordmark } from "../site/footers";
import { DetailDossier } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutSpread } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSplit,
  footer: FooterWordmark,
  list: ListAlternating,
  detail: DetailDossier,
  plans: PlansRows,
  about: AboutSpread,
  contact: ContactPhoto,
  intro: "center",
};

const DARK: Palette = {
  bg: "#0F1412",
  surface: "#141B18",
  text: "#F3EFE7",
  muted: "#B5B2A9",
  line: "#2C332F",
};

const LIGHT: Palette = {
  bg: "#F7F5EF",
  surface: "#ECE8DE",
  text: "#1B211E",
  muted: "#5A5F59",
  line: "#D3CDBF",
};

export default function MarbleBronze({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#C5A059";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "editorial",
    ...(mode.current === "dark" ? DARK : LIGHT),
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
      mode={mode}
      font="'Plus Jakarta Sans', sans-serif"
      logo={
        <span
          className="text-2xl tracking-[0.22em] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] tracking-[0.18em] uppercase"
      layout={layout}
      home={
        <>
          <HeroCover />
          <StatementBand />
          <ListAlternating heading limit={2} />
          <QuoteBand />
        </>
      }
    />
  );
}
