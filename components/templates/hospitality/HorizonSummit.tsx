"use client";

import React from "react";
import { ArrowUpRight, Calendar } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListRows } from "../site/lists";
import { ActionBand } from "../site/bands";
import { HeaderCells } from "../site/headers";
import { FooterWordmark } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderCells,
  footer: FooterWordmark,
  list: ListRows,
  detail: DetailSplit,
  plans: PlansSheet,
  about: AboutNumbers,
  contact: ContactSplit,
  intro: "band",
};

const DARK: Palette = {
  bg: "#080912",
  surface: "#0F1120",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#34374F",
};

const LIGHT: Palette = {
  bg: "#F8F7FD",
  surface: "#ECEAF8",
  text: "#11122A",
  muted: "#53546F",
  line: "#CFCDE6",
};

export default function HorizonSummit({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#E879F9";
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
        <span
          className="text-lg font-extrabold tracking-wider uppercase"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] font-bold tracking-wider uppercase"
      layout={layout}
      home={
        <>
          {/* Electric Stage Hero */}
          <section className="relative overflow-hidden px-6 pt-20 pb-24">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
              style={{ background: `radial-gradient(circle, ${accent}, #6366F1)` }}
            />
            <div className="relative mx-auto max-w-5xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--text)/[0.05] px-4 py-1.5 text-xs font-semibold text-(--muted)">
                <Calendar className="h-3.5 w-3.5" style={{ color: accentText }} />
                {data.heroBadge}
              </div>
              <h1
                className="mt-6 leading-[0.98] font-extrabold tracking-tight text-(--text) uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-(--muted) sm:text-base">
                {data.heroSubheadline}
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-extrabold uppercase"
                  style={solid(accent, "dark")}
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center rounded-full border border-(--line) px-7 py-3.5 text-xs font-bold text-(--text) uppercase hover:bg-(--text)/10"
                >
                  {data.secondaryCta}
                </SiteLink>
              </div>

              <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {data.stats.map((s, idx) => (
                  <div key={idx} className="rounded-2xl border border-(--line) bg-(--surface)/80 p-5">
                    <div
                      className="text-xl font-extrabold lg:text-3xl"
                      style={{ fontFamily: "'Syne', sans-serif", color: accentText }}
                    >
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs text-(--muted)">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <ListRows heading />
          <PlansSheet heading />
          <ActionBand />
        </>
      }
    />
  );
}
