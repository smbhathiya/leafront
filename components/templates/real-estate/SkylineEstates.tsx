"use client";

import React from "react";
import { Building2 } from "lucide-react";
import { Palette, TemplateTheme, readable, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroMosaic } from "../site/heroes";
import { ListCatalog, ListMosaic } from "../site/lists";
import { StoryBand, VisitBand } from "../site/bands";
import { HeaderUtility } from "../site/headers";
import { FooterColumns } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansCards } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderUtility,
  footer: FooterColumns,
  list: ListMosaic,
  detail: DetailSplit,
  plans: PlansCards,
  about: AboutNumbers,
  contact: ContactSplit,
  intro: "band",
};

const DARK: Palette = {
  bg: "#0B0E14",
  surface: "#10141D",
  text: "#F1F5F9",
  muted: "#9BA9BD",
  line: "#232A38",
};

const LIGHT: Palette = {
  bg: "#F6F8FB",
  surface: "#E8EDF5",
  text: "#0F172A",
  muted: "#4B5A70",
  line: "#CBD5E3",
};

export default function SkylineEstates({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#3B82F6";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, mode.current === "dark" ? theme.bg : theme.surface);

  return (
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      mode={mode}
      font="'Inter', sans-serif"
      logo={
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5" style={{ color: accentText }} />
          <span
            className="text-base font-bold tracking-wide uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.logoText}
          </span>
        </div>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroMosaic />
          <ListCatalog heading />
          <StoryBand />
          <PlansCards heading />
          <VisitBand />
        </>
      }
    />
  );
}
