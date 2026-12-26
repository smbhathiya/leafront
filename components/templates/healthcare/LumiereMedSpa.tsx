"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { TemplateTheme, readable, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListMenu } from "../site/lists";
import { QuoteBand, StoryBand } from "../site/bands";
import { HeaderStacked } from "../site/headers";
import { FooterCentered } from "../site/footers";
import { DetailArticle } from "../site/details";
import { PlansRows } from "../site/pricing";
import { AboutSpread } from "../site/about";
import { ContactColumn } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderStacked,
  footer: FooterCentered,
  list: ListMenu,
  detail: DetailArticle,
  plans: PlansRows,
  about: AboutSpread,
  contact: ContactColumn,
  intro: "center",
};

export default function LumiereMedSpa({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#9A6B5C";
  const theme: TemplateTheme = {
    look: "editorial",
    bg: "#FAF6F2",
    surface: "#F1E8DF",
    text: "#2E2522",
    muted: "#655751",
    line: "#DCCFC4",
    accent,
    headingFont: "'Cormorant Garamond', serif",
    headingClass: "text-4xl font-medium sm:text-5xl",
    width: "max-w-6xl",
  };
  const accentText = readable(accent, theme.surface);

  return (
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      font="'DM Sans', sans-serif"
      logo={
        <span
          className="text-2xl tracking-[0.18em] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] tracking-wider uppercase"
      layout={layout}
      home={
        <>
          {/* Warm Aesthetic Hero */}
          <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs tracking-[0.22em] uppercase" style={{ color: accentText }}>
                {data.heroBadge}
              </p>
              <h1
                className="mt-4 text-5xl leading-[1.04] font-medium text-[#241C19] sm:text-7xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {data.heroHeadline}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#655751]">
                {data.heroSubheadline}
              </p>
              <div className="mt-8 flex justify-center gap-3.5">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-2 rounded-full px-7 min-h-11 py-3 text-xs font-semibold"
                  style={solid(accent)}
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center rounded-full border border-[#2E2522]/20 px-7 min-h-11 py-3 text-xs font-semibold text-[#2E2522]"
                >
                  {data.secondaryCta}
                </SiteLink>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
              <img
                src={data.heroImage}
                alt={data.businessName}
                className="h-80 w-full rounded-3xl object-cover md:col-span-8 md:h-[400px]"
              />
              <div className="flex flex-col justify-between rounded-3xl bg-[#F1E8DF] p-7 md:col-span-4">
                <Sparkles className="h-6 w-6" style={{ color: accent }} />
                <div>
                  <p
                    className="text-2xl leading-snug italic text-[#241C19]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    &ldquo;{data.testimonials[0]?.quote}&rdquo;
                  </p>
                  <div className="mt-4 text-xs font-semibold text-[#655751]">
                    — {data.testimonials[0]?.author}
                  </div>
                </div>
              </div>
            </div>
          </section>
          <ListMenu heading />
          <StoryBand />
          <QuoteBand />
        </>
      }
    />
  );
}
