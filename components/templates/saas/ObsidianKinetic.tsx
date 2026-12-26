"use client";

import React from "react";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { ItemLink, SiteLink } from "../site/context";
import { ListPinned } from "../site/lists";
import { ActionBand, QuoteBand } from "../site/bands";
import { HeaderFloating } from "../site/headers";
import { FooterColumns } from "../site/footers";
import { DetailSplit } from "../site/details";
import { PlansSpotlight } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactSplit } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderFloating,
  footer: FooterColumns,
  list: ListPinned,
  detail: DetailSplit,
  plans: PlansSpotlight,
  about: AboutNumbers,
  contact: ContactSplit,
  intro: "center",
};

const DARK: Palette = {
  bg: "#07080D",
  surface: "#0C0D14",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#23242F",
};

const LIGHT: Palette = {
  bg: "#F8F8FC",
  surface: "#EDEDF6",
  text: "#11121D",
  muted: "#53556B",
  line: "#D3D4E3",
};

export default function ObsidianKinetic({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#8B5CF6";
  const mode = useMode(data.appearance);
  const theme: TemplateTheme = {
    look: "soft",
    ...(mode.current === "dark" ? DARK : LIGHT),
    accent,
    headingFont: "'Plus Jakarta Sans', sans-serif",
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
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black"
            style={solid(accent)}
          >
            {data.logoText.slice(0, 1)}
          </span>
          <span
            className="text-sm font-bold tracking-wider uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {data.logoText}
          </span>
        </div>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          {/* Hero with Luminous Mesh & Floating Command UI */}
          <section className="relative overflow-hidden px-6 pt-20 pb-24">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
              style={{ background: `radial-gradient(circle, ${accent}, #22D3EE)` }}
            />

            <div className="relative mx-auto max-w-5xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--text)/[0.04] px-4 py-1.5 text-xs font-medium text-(--muted) backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" style={{ color: accentText }} />
                {data.heroBadge}
              </div>

              <h1
                className="mx-auto max-w-4xl bg-gradient-to-b from-(--text) to-(--text) bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:leading-[1.08]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {data.heroHeadline}
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-(--muted) sm:text-lg">
                {data.heroSubheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold shadow-xl transition hover:brightness-110"
                  style={{
                    ...solid(accent),
                    boxShadow: `0 10px 35px -10px ${accent}`,
                  }}
                >
                  {data.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-(--text)/[0.04] px-6 py-3.5 text-sm font-semibold text-(--muted) backdrop-blur-md transition hover:border-(--muted)"
                >
                  <Terminal className="h-4 w-4 text-(--muted)" />
                  {data.secondaryCta}
                </SiteLink>
              </div>

              {/* Interactive Glass Product Frame */}
              <div className="mt-16 overflow-hidden rounded-2xl border border-(--line) bg-(--surface) p-2 shadow-2xl backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-xl border border-(--line) bg-(--surface)">
                  <img
                    src={data.heroImage}
                    alt={data.businessName}
                    className="h-64 w-full object-cover opacity-70 sm:h-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-(--bg) via-(--bg)/40 to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">
                    {data.stats.map((stat, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-(--line) bg-(--bg)/85 p-3.5 text-left backdrop-blur-md"
                      >
                        <div
                          className="text-xl font-bold text-(--text) sm:text-2xl"
                          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          {stat.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-(--muted)">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Bento Grid Capabilities */}
          <section className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: accentText }}>
                {data.offeringsLabel}
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-(--text) sm:text-4xl"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {data.offeringsHeadline}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
              {data.offerings.map((item, idx) => {
                const spanClass = idx === 0 || idx === 3 ? "md:col-span-4" : "md:col-span-2";
                return (
                  <div
                    key={item.id}
                    className={`group relative overflow-hidden rounded-2xl border border-(--line) bg-gradient-to-b from-(--text)/[0.05] to-(--text)/[0.01] p-6 transition hover:border-(--muted) ${spanClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase"
                        style={{ backgroundColor: `${accent}22`, color: accentText }}
                      >
                        {item.badge || "Feature"}
                      </span>
                      {item.meta && (
                        <span className="font-mono text-[11px] text-(--muted)">{item.meta}</span>
                      )}
                    </div>

                    <h3
                      className="mt-5 text-xl font-bold text-(--text)"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      <ItemLink item={item}>{item.title}</ItemLink>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>

                    {item.price && (
                      <div className="mt-4 font-mono text-sm font-semibold text-(--text)">{item.price}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
          <QuoteBand />
          <PlansSpotlight heading />
          <ActionBand />
        </>
      }
    />
  );
}
