"use client";

import React from "react";
import { Compass } from "lucide-react";
import { Palette, TemplateTheme, readable, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroStage } from "../site/heroes";
import { ListFeature, ListStrip } from "../site/lists";
import { QuoteBand, StoryBand } from "../site/bands";
import { HeaderOverlay } from "../site/headers";
import { FooterInvite } from "../site/footers";
import { DetailDossier } from "../site/details";
import { PlansCards } from "../site/pricing";
import { AboutSpread } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderOverlay,
  footer: FooterInvite,
  list: ListFeature,
  detail: DetailDossier,
  plans: PlansCards,
  about: AboutSpread,
  contact: ContactDirect,
  intro: "left",
};

const DARK: Palette = {
  bg: "#0E1614",
  surface: "#131F1C",
  text: "#ECFDF5",
  muted: "#A7C4BA",
  line: "#24352F",
};

const LIGHT: Palette = {
  bg: "#F4F7F3",
  surface: "#E5ECE4",
  text: "#14241E",
  muted: "#4A5F55",
  line: "#C7D4CA",
};

export default function NomadExpeditions({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#F59E0B";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Outfit', sans-serif",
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
          <Compass className="h-5 w-5" style={{ color: accentText }} />
          <span
            className="text-base font-bold tracking-wider uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {data.logoText}
          </span>
        </div>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroStage />
          <ListStrip heading />
          <StoryBand />
          <QuoteBand />
        </>
      }
    />
  );
}
