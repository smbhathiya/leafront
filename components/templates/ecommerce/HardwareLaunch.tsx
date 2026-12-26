"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListAlternating, ListFeature } from "../site/lists";
import { StatementBand } from "../site/bands";
import { HeaderOverlay } from "../site/headers";
import { FooterWordmark } from "../site/footers";
import { DetailDossier } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderOverlay,
  footer: FooterWordmark,
  list: ListAlternating,
  detail: DetailDossier,
  plans: PlansSheet,
  about: AboutNumbers,
  contact: ContactDirect,
  intro: "center",
};

const DARK: Palette = {
  bg: "#060608",
  surface: "#0E0E12",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#2A2A31",
};

const LIGHT: Palette = {
  bg: "#F6F6F7",
  surface: "#ECECEE",
  text: "#101014",
  muted: "#54545C",
  line: "#D3D3D8",
};

export default function HardwareLaunch({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#F97316";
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
        <span
          className="font-mono text-sm font-bold tracking-[0.2em] uppercase"
        >
          {data.logoText}
        </span>
      }
      navClass="font-mono text-[13px]"
      layout={layout}
      home={
        <>
          {/* Industrial Matte Hero */}
          <section className="mx-auto max-w-6xl px-6 pt-16 pb-24">
            <div className="text-center">
              <span
                className="inline-block rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase"
                style={{ borderColor: `${accent}66`, color: accentText }}
              >
                {data.heroBadge}
              </span>
              <h1
                className="mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight text-(--text) sm:text-7xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-(--muted) sm:text-base">
                {data.heroSubheadline}
              </p>
              <div className="mt-8 flex justify-center gap-3">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-xs font-bold uppercase"
                  style={solid(accent, "dark")}
                >
                  {data.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center rounded-full border border-(--line) px-7 py-3.5 font-mono text-xs text-(--muted) uppercase hover:bg-(--text)/5"
                >
                  {data.secondaryCta}
                </SiteLink>
              </div>
            </div>

            <div className="mt-14 overflow-hidden rounded-3xl border border-(--line) bg-(--surface) p-3">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-80 w-full rounded-2xl object-cover sm:h-[460px]"
              />
            </div>

            {/* Spec Strip */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {data.stats.map((s, idx) => (
                <div key={idx} className="rounded-2xl border border-(--line) bg-(--surface) p-5">
                  <div className="font-mono text-2xl font-bold" style={{ color: accentText }}>
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-(--muted) uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
          <ListFeature heading />
          <StatementBand />
          <PlansSheet heading />
        </>
      }
    />
  );
}
