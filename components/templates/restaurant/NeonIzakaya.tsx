"use client";

import React from "react";
import { ArrowUpRight, Flame } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListAlternating, ListStrip } from "../site/lists";
import { ActionBand, StatementBand } from "../site/bands";
import { HeaderCells } from "../site/headers";
import { FooterWordmark } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutSpread } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderCells,
  footer: FooterWordmark,
  list: ListAlternating,
  detail: DetailSplit,
  plans: PlansSheet,
  about: AboutSpread,
  contact: ContactSplit,
  intro: "band",
};

const DARK: Palette = {
  bg: "#111114",
  surface: "#17171C",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#3F3F46",
};

const LIGHT: Palette = {
  bg: "#FAF7F2",
  surface: "#EFE9DF",
  text: "#17171C",
  muted: "#56535A",
  line: "#D3CABC",
};

export default function NeonIzakaya({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#FF4D2E";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "bold",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Syne', sans-serif",
    headingClass: "text-xl font-extrabold uppercase sm:text-4xl",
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
        <div
          className="flex items-center gap-2 text-lg font-extrabold tracking-wider uppercase"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          <Flame className="h-5 w-5" style={{ color: accentText }} />
          {data.logoText}
        </div>
      }
      navClass="text-[13px] font-bold tracking-wider uppercase"
      layout={layout}
      home={
        <>
          {/* Kinetic Urban Hero */}
          <section className="relative overflow-hidden px-6 pt-16 pb-20">
            <div className="mx-auto max-w-6xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-(--line) bg-(--text)/5 px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
                {data.heroBadge}
              </div>

              <h1
                className="mt-6 leading-[0.95] font-extrabold tracking-tight text-(--text) uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>

              <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-(--muted)">{data.heroSubheadline}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <SiteLink
                      to="primary"
                      className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-extrabold tracking-wider uppercase"
                      style={solid(accent, "dark")}
                    >
                      {data.primaryCta}
                      <ArrowUpRight className="h-4 w-4" />
                    </SiteLink>
                    <SiteLink
                      to="secondary"
                      className="inline-flex items-center rounded-lg border border-(--line) px-6 py-3.5 text-xs font-bold tracking-wider text-(--text) uppercase hover:bg-(--text)/10"
                    >
                      {data.secondaryCta}
                    </SiteLink>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative overflow-hidden rounded-2xl border border-(--line)">
                    <img
                      src={data.heroImage}
                      alt={data.businessName}
                      className="h-72 w-full object-cover sm:h-96"
                    />
                    <div
                      className="absolute bottom-4 left-4 rounded-lg px-3.5 py-2 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
                      style={{ backgroundColor: "#FBBF24" }}
                    >
                      {data.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Bold Ribbon Bar */}
          <div
            className="overflow-hidden py-3 text-xs font-extrabold tracking-wider text-zinc-950 uppercase"
            style={{ backgroundColor: accent, fontFamily: "'Syne', sans-serif" }}
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-3 px-6 lg:grid-cols-4">
              {data.stats.map((s, i) => (
                <span key={i}>
                  {s.value} {s.label}
                </span>
              ))}
            </div>
          </div>
          <ListStrip heading />
          <StatementBand />
          <ActionBand />
        </>
      }
    />
  );
}
