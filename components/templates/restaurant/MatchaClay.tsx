"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TemplateTheme, readable, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListFeature, ListMosaic } from "../site/lists";
import { StoryBand, VisitBand } from "../site/bands";
import { HeaderBar } from "../site/headers";
import { FooterColumns } from "../site/footers";
import { DetailFeature } from "../site/details";
import { PlansCards } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactPhoto } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderBar,
  footer: FooterColumns,
  list: ListMosaic,
  detail: DetailFeature,
  plans: PlansCards,
  about: AboutPortrait,
  contact: ContactPhoto,
  intro: "left",
};

export default function MatchaClay({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#C2593F";
  const theme: TemplateTheme = {
    look: "soft",
    bg: "#F7F3EB",
    surface: "#EDE5D8",
    text: "#2B2621",
    muted: "#5E564D",
    line: "#D9CFBF",
    accent,
    headingFont: "'Fraunces', serif",
    headingClass: "text-3xl font-semibold sm:text-4xl",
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
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {data.businessName}
        </span>
      }
      navClass="text-[13px] font-medium"
      layout={layout}
      home={
        <>
          {/* Warm Organic Hero with Arched Photo */}
          <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span
                className="inline-block rounded-full px-3.5 py-1 text-xs font-medium"
                style={{ backgroundColor: `${accent}18`, color: accentText }}
              >
                {data.heroBadge}
              </span>
              <h1
                className="mt-5 text-4xl leading-[1.08] font-semibold text-[#231F1B] sm:text-6xl"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {data.heroHeadline}
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#5C5349] sm:text-base">
                {data.heroSubheadline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-1.5 rounded-full px-6 min-h-11 py-3 text-xs font-semibold"
                  style={solid(accent)}
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center rounded-full border border-[#2B2621]/20 px-6 min-h-11 py-3 text-xs font-semibold text-[#2B2621] hover:bg-[#2B2621]/5"
                >
                  {data.secondaryCta}
                </SiteLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-t-[180px] rounded-b-[28px] border-4 border-[#EDE5D8] shadow-xl">
                <img
                  src={data.heroImage}
                  alt={data.businessName}
                  className="h-[380px] w-full object-cover sm:h-[460px]"
                />
              </div>
            </div>
          </section>
          <VisitBand />
          <ListFeature heading />
          <StoryBand flip />
        </>
      }
    />
  );
}
