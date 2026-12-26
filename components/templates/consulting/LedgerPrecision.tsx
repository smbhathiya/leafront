"use client";

import React from "react";
import { TrendingUp } from "lucide-react";
import { TemplateTheme } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroColumns } from "../site/heroes";
import { ListPinned } from "../site/lists";
import { ActionBand } from "../site/bands";
import { HeaderFloating } from "../site/headers";
import { FooterCells } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansCards } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderFloating,
  footer: FooterCells,
  list: ListPinned,
  detail: DetailSplit,
  plans: PlansCards,
  about: AboutNumbers,
  contact: ContactPhoto,
  intro: "left",
};

export default function LedgerPrecision({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#059669";
  const theme: TemplateTheme = {
    look: "technical",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    text: "#0F172A",
    muted: "#475569",
    line: "#CBD5E1",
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
          <TrendingUp className="h-4 w-4" style={{ color: accent }} />
          <span
            className="text-base font-bold tracking-tight text-slate-950"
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
          <HeroColumns />
          <ListPinned heading />
          <PlansCards heading />
          <ActionBand />
        </>
      }
    />
  );
}
