"use client";

import React from "react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroStage } from "../site/heroes";
import { ListCatalog } from "../site/lists";
import { PhotoBand, StatementBand } from "../site/bands";
import { HeaderSplit } from "../site/headers";
import { FooterLine } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactColumn } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSplit,
  footer: FooterLine,
  list: ListCatalog,
  detail: DetailSplit,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactColumn,
  intro: "left",
};

export default function AtelierFlagship({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#1C1917";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FBFBF9",
    surface: "#F1EFEA",
    text: "#1C1917",
    muted: "#57534E",
    line: "#D6D3CB",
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
          className="text-xl tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] tracking-wider uppercase"
      layout={layout}
      home={
        <>
          <HeroStage />
          <ListCatalog heading />
          <PhotoBand />
          <StatementBand />
        </>
      }
    />
  );
}
