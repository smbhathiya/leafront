"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TemplateTheme, solid } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { ItemLink, SiteLink } from "../site/context";
import { ListRows } from "../site/lists";
import { ActionBand, StatementBand } from "../site/bands";
import { HeaderCells } from "../site/headers";
import { FooterCells } from "../site/footers";
import { DetailDossier } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutNumbers } from "../site/about";
import { ContactDirect } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderCells,
  footer: FooterCells,
  list: ListRows,
  detail: DetailDossier,
  plans: PlansSheet,
  about: AboutNumbers,
  contact: ContactDirect,
  intro: "columns",
};

export default function SwissBrutalist({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#C8FF00";
  const theme: TemplateTheme = {
    look: "bold",
    bg: "#F4F4F0",
    surface: "#FFFFFF",
    text: "#111111",
    muted: "#3F3F46",
    line: "#111111",
    accent,
    headingFont: "'Syne', sans-serif",
    headingClass: "text-xl font-extrabold uppercase sm:text-4xl",
    width: "max-w-6xl",
  };

  return (
    <SiteShell
      data={data}
      path={path}
      theme={theme}
      font="'Space Grotesk', sans-serif"
      logo={
        <span
          className="text-xl font-extrabold tracking-tight uppercase"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {data.logoText}
        </span>
      }
      navClass="text-[13px] font-bold tracking-wider uppercase"
      layout={layout}
      home={
        <>
          {/* Oversized Swiss Typography Hero */}
          <section className="mx-auto max-w-6xl border-x-2 border-[#111111] px-6 py-16 lg:py-24">
            <div className="inline-block border border-[#111111] bg-white px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
              {data.heroBadge}
            </div>
            <h1
              className="mt-6 leading-[0.94] font-extrabold tracking-tight uppercase text-[clamp(1.25rem,5.9vw,5rem)]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {data.heroHeadline}
            </h1>

            <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t-2 border-[#111111] pt-8 lg:grid-cols-12">
              <p className="text-base leading-relaxed text-zinc-700 lg:col-span-7">
                {data.heroSubheadline}
              </p>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <SiteLink
                  to="primary"
                  className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#111111] px-6 py-3.5 text-xs font-bold text-white uppercase transition hover:opacity-90"
                >
                  {data.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </SiteLink>
                <SiteLink
                  to="secondary"
                  className="inline-flex items-center border-2 border-[#111111] px-6 py-3.5 text-xs font-bold uppercase"
                  style={solid(accent, "dark")}
                >
                  {data.secondaryCta}
                </SiteLink>
              </div>
            </div>
          </section>
          {/* Numbered Case Study Index */}
          <section className="mx-auto max-w-6xl border-x-2 border-[#111111]">
            <div className="border-b-2 border-[#111111] p-8">
              <span className="text-xs font-bold tracking-widest uppercase">{data.offeringsLabel}</span>
              <h2
                className="mt-2 text-xl font-extrabold uppercase sm:text-4xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {data.offeringsHeadline}
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y-2 divide-[#111111] md:grid-cols-2 md:divide-x-2">
              {data.offerings.map((work, idx) => (
                <div key={work.id} className="group flex flex-col justify-between bg-[#F4F4F0] p-6 transition hover:bg-white">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold uppercase">
                      <span>0{idx + 1} / {work.badge || "CASE"}</span>
                      <span
                        className="border border-[#111111] px-2 py-0.5 text-[11px]"
                        style={solid(accent, "dark")}
                      >
                        {work.meta || work.subtitle}
                      </span>
                    </div>
                    <div className="mt-4 overflow-hidden border-2 border-[#111111]">
                      <img
                        src={work.image || data.heroImage}
                        alt={work.title}
                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3
                      className="mt-5 text-lg font-extrabold lg:text-2xl uppercase"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      <ItemLink item={work}>{work.title}</ItemLink>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700">{work.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <StatementBand />
          <ActionBand />
        </>
      }
    />
  );
}
