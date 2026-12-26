"use client";

import React from "react";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { ItemLink, SiteLink } from "../site/context";
import { ListPinned } from "../site/lists";
import { QuoteBand } from "../site/bands";
import { HeaderFloating } from "../site/headers";
import { FooterInvite } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansSpotlight } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactColumn } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderFloating,
  footer: FooterInvite,
  list: ListPinned,
  detail: DetailFeature,
  plans: PlansSpotlight,
  about: AboutNumbers,
  contact: ContactColumn,
  intro: "center",
};

const DARK: Palette = {
  bg: "#0B0A1A",
  surface: "#100E24",
  text: "#EEF2FF",
  muted: "#B4B6DA",
  line: "#2A2748",
};

const LIGHT: Palette = {
  bg: "#F8F8FE",
  surface: "#EEEDFB",
  text: "#17143A",
  muted: "#55527A",
  line: "#D5D3EE",
};

export default function CohortAcademy({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#818CF8";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
    headingClass: "text-3xl font-bold sm:text-4xl",
    width: "max-w-5xl",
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
          <GraduationCap className="h-5 w-5" style={{ color: accentText }} />
          <span
            className="text-base font-bold tracking-tight text-(--text)"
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
          {/* Cohort Hero */}
          <section className="relative overflow-hidden px-6 pt-20 pb-24">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
              style={{ backgroundColor: accent }}
            />
            <div className="relative mx-auto max-w-5xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-(--highlight)">
                <Sparkles className="h-3.5 w-3.5" />
                {data.heroBadge}
              </div>
              <h1
                className="mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-(--text) sm:text-6xl"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-(--muted) sm:text-base">
                {data.heroSubheadline}
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-xs font-bold shadow-lg"
                  style={solid(accent)}
                >
                  {data.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center rounded-xl border border-(--line) bg-(--text)/[0.04] px-7 py-3.5 text-xs font-semibold text-(--text) hover:bg-(--text)/10"
                >
                  {data.secondaryCta}
                </SiteLink>
              </div>

              {/* Outcomes Strip */}
              <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {data.stats.map((s, idx) => (
                  <div key={idx} className="rounded-2xl border border-(--line) bg-(--surface)/80 p-5">
                    <div className="text-2xl font-extrabold text-(--text) sm:text-3xl">{s.value}</div>
                    <div className="mt-1 text-xs text-(--muted)">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          {/* Curriculum Syllabus */}
          <section className="mx-auto max-w-5xl px-6 py-20">
            <p className="text-xs font-bold tracking-widest uppercase" style={{ color: accentText }}>
              {data.offeringsLabel}
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-(--text) sm:text-4xl"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.offeringsHeadline}
            </h2>
            <div className="mt-10 space-y-4">
              {data.offerings.map((mod) => (
                <div
                  key={mod.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-(--line) bg-(--surface)/60 p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span
                        className="rounded-md px-2.5 py-0.5 font-semibold text-(--text)"
                        style={{ backgroundColor: `${accent}33`, color: accentText }}
                      >
                        {mod.badge}
                      </span>
                      <span className="text-(--muted)">{mod.subtitle}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-(--text)"><ItemLink item={mod}>{mod.title}</ItemLink></h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-(--muted)">
                      {mod.description}
                    </p>
                  </div>
                  {mod.meta && (
                    <span className="shrink-0 self-start rounded-full border border-(--line) px-3 py-1 text-[11px] font-medium text-(--highlight)">
                      {mod.meta}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
          <QuoteBand />
          <PlansSpotlight heading />
        </>
      }
    />
  );
}
