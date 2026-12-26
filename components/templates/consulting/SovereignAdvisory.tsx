"use client";

import React from "react";
import { Scale } from "lucide-react";
import { Palette, TemplateTheme, readable, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroBookend } from "../site/heroes";
import { ListAlternating, ListFeature } from "../site/lists";
import { QuoteBand, StatementBand } from "../site/bands";
import { HeaderUtility } from "../site/headers";
import { FooterColumns } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansSpotlight } from "../site/pricing";
import { AboutSpread } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderUtility,
  footer: FooterColumns,
  list: ListAlternating,
  detail: DetailFeature,
  plans: PlansSpotlight,
  about: AboutSpread,
  contact: ContactSplit,
  intro: "band",
};

const DARK: Palette = {
  bg: "#0A111F",
  surface: "#0E172A",
  text: "#F1F5F9",
  muted: "#A3B1C6",
  line: "#25304A",
};

const LIGHT: Palette = {
  bg: "#F7F8FA",
  surface: "#ECEFF4",
  text: "#0E172A",
  muted: "#475569",
  line: "#CBD3DF",
};

export default function SovereignAdvisory({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#C6A87C";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "editorial",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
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
        <div className="flex items-center gap-2.5">
          <Scale className="h-4 w-4" style={{ color: accentText }} />
          <span
            className="text-xl tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {data.logoText}
          </span>
        </div>
      }
      navClass="text-[13px] tracking-[0.16em] uppercase"
      layout={layout}
      home={
        <>
          <HeroBookend />
          <StatementBand />
          <ListFeature heading />
          <QuoteBand />
        </>
      }
    />
  );
}
