"use client";

import React from "react";
import { Palette, TemplateTheme, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroIndex } from "../site/heroes";
import { ListMosaic } from "../site/lists";
import { PhotoBand, QuoteBand, StatementBand } from "../site/bands";
import { HeaderFloating } from "../site/headers";
import { FooterInvite } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSpotlight } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderFloating,
  footer: FooterInvite,
  list: ListMosaic,
  detail: DetailSplit,
  plans: PlansSpotlight,
  about: AboutPortrait,
  contact: ContactSplit,
  intro: "center",
};

const DARK: Palette = {
  bg: "#08070C",
  surface: "#0E0C15",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#27242F",
};

const LIGHT: Palette = {
  bg: "#FAF8FB",
  surface: "#F1EDF3",
  text: "#1A141F",
  muted: "#5B5263",
  line: "#DCD4E0",
};

export default function VelvetMotion({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#F43F5E";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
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
      mode={mode}
      font="'Inter', sans-serif"
      logo={
        <span
          className="text-lg font-bold tracking-wider uppercase"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          <HeroIndex />
          <PhotoBand />
          <StatementBand />
          <PlansSpotlight heading />
          <QuoteBand />
        </>
      }
    />
  );
}
