"use client";

import React from "react";
import { ArrowUpRight, Dumbbell } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListMosaic, ListRows } from "../site/lists";
import { HeaderCells } from "../site/headers";
import { FooterWordmark } from "../site/footers";
import { DetailDossier } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderCells,
  footer: FooterWordmark,
  list: ListRows,
  detail: DetailDossier,
  plans: PlansSheet,
  about: AboutNumbers,
  contact: ContactSplit,
  intro: "band",
};

const DARK: Palette = {
  bg: "#09090B",
  surface: "#111115",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#3F3F46",
};

const LIGHT: Palette = {
  bg: "#F5F5F2",
  surface: "#E9E9E4",
  text: "#101012",
  muted: "#52525B",
  line: "#C9C9C2",
};

export default function KineticIron({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#D9F99D";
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
          className="flex items-center gap-2 text-lg font-extrabold tracking-widest uppercase"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          <Dumbbell className="h-5 w-5" style={{ color: accentText }} />
          {data.logoText}
        </div>
      }
      navClass="text-[13px] font-bold tracking-wider uppercase"
      layout={layout}
      home={
        <>
          {/* High-Voltage Athletic Hero */}
          <section className="relative overflow-hidden px-6 pt-16 pb-24">
            <div className="mx-auto max-w-6xl">
              <div className="inline-block border border-(--line) px-3 py-1 text-[11px] font-bold tracking-widest uppercase" style={{ color: accentText }}>
                {data.heroBadge}
              </div>
              <h1
                className="mt-6 leading-[0.94] font-extrabold tracking-tight text-(--text) uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>

              <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-(--muted)">{data.heroSubheadline}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <SiteLink
                      to="primary"
                      className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-extrabold tracking-wider uppercase"
                      style={solid(accent, "dark")}
                    >
                      {data.primaryCta}
                      <ArrowUpRight className="h-4 w-4" />
                    </SiteLink>
                    <SiteLink
                      to="secondary"
                      className="inline-flex items-center border border-(--line) px-7 py-3.5 text-xs font-bold tracking-wider text-(--text) uppercase hover:bg-(--text)/10"
                    >
                      {data.secondaryCta}
                    </SiteLink>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <img
                    src={data.heroImage}
                    alt={data.businessName}
                    className="h-72 w-full object-cover grayscale contrast-125 sm:h-96"
                  />
                </div>
              </div>
            </div>
          </section>
          {/* Volt Stats Bar */}
          <section style={{ backgroundColor: accent }} className="text-zinc-950">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-zinc-950/15 sm:grid-cols-4 sm:divide-y-0">
              {data.stats.map((s, idx) => (
                <div key={idx} className="p-6">
                  <div
                    className="text-xl font-extrabold lg:text-4xl"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="mt-1 text-[11px] font-bold tracking-wider uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
          <ListMosaic heading />
          <PlansSheet heading />
        </>
      }
    />
  );
}
