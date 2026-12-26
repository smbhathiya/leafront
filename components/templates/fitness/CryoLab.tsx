"use client";

import React from "react";
import { Activity } from "lucide-react";
import { Palette, TemplateTheme, readable, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroColumns } from "../site/heroes";
import { ListPinned } from "../site/lists";
import { PhotoBand } from "../site/bands";
import { HeaderFloating } from "../site/headers";
import { FooterCells } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSpotlight } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderFloating,
  footer: FooterCells,
  list: ListPinned,
  detail: DetailSplit,
  plans: PlansSpotlight,
  about: AboutPortrait,
  contact: ContactDirect,
  intro: "columns",
};

const DARK: Palette = {
  bg: "#070D10",
  surface: "#0B1318",
  text: "#F1F5F9",
  muted: "#9FB0BF",
  line: "#1E2D36",
};

const LIGHT: Palette = {
  bg: "#F4F9FB",
  surface: "#E6F0F4",
  text: "#0A1A22",
  muted: "#475E6B",
  line: "#C6D8E0",
};

export default function CryoLab({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#38BDF8";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "technical",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Space Grotesk', sans-serif",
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
        <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider">
          <Activity className="h-4 w-4" style={{ color: accentText }} />
          {data.logoText}
        </div>
      }
      navClass="font-mono text-[13px]"
      layout={layout}
      home={
        <>
          <HeroColumns />
          <ListPinned heading />
          <PhotoBand />
          <PlansSpotlight heading />
        </>
      }
    />
  );
}
