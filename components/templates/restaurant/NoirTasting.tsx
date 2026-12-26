"use client";

import React from "react";
import { Palette, TemplateTheme, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { HeroBookend } from "../site/heroes";
import { ListMenu } from "../site/lists";
import { PhotoBand, QuoteBand, VisitBand } from "../site/bands";
import { HeaderSplit } from "../site/headers";
import { FooterCentered } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutLetter } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSplit,
  footer: FooterCentered,
  list: ListMenu,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutLetter,
  contact: ContactDirect,
  intro: "center",
};

const DARK: Palette = {
  bg: "#0D0B0A",
  surface: "#14100E",
  text: "#F5EFE6",
  muted: "#B8AFA4",
  line: "#2E2824",
};

const LIGHT: Palette = {
  bg: "#F8F4EC",
  surface: "#EEE7DA",
  text: "#1D1713",
  muted: "#645A50",
  line: "#D8CDBC",
};

export default function NoirTasting({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#D4AF37";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "editorial",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-5xl",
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
          className="text-2xl tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] tracking-[0.18em] uppercase"
      layout={layout}
      home={
        <>
          <HeroBookend />
          <ListMenu heading />
          <PhotoBand />
          <QuoteBand />
          <VisitBand />
        </>
      }
    />
  );
}
