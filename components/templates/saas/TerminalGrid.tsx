"use client";

import React from "react";
import { ArrowRight, Terminal } from "lucide-react";
import { Palette, TemplateTheme, readable, solid, useMode } from "../shared";
import SiteShell, { SiteLayout, TemplateProps } from "../site/shell";
import { SiteLink } from "../site/context";
import { ListRows } from "../site/lists";
import { HeaderSide } from "../site/headers";
import { FooterLine } from "../site/footers";
import { DetailDossier } from "../site/details";
import { PlansSheet } from "../site/pricing";
import { AboutPortrait } from "../site/about";
import { ContactColumn } from "../site/contact";

const layout: SiteLayout = {
  header: HeaderSide,
  footer: FooterLine,
  list: ListRows,
  detail: DetailDossier,
  plans: PlansSheet,
  about: AboutPortrait,
  contact: ContactColumn,
  intro: "columns",
  side: true,
};

const DARK: Palette = {
  bg: "#0A0C0B",
  surface: "#0D110F",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  line: "#262A28",
};

const LIGHT: Palette = {
  bg: "#F5F8F6",
  surface: "#E8EEEA",
  text: "#0C1410",
  muted: "#4C5B53",
  line: "#C8D4CC",
};

export default function TerminalGrid({ data, path }: TemplateProps) {
  const accent = data.accentColor || "#10B981";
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
        <div className="flex items-center gap-2 font-mono text-sm font-bold">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
          <span>{data.logoText}</span>
          <span className="text-(--muted)">/v3</span>
        </div>
      }
      navClass="font-mono text-[13px]"
      layout={layout}
      home={
        <>
          {/* Split Blueprint Hero with Live Code Panel */}
          <section className="mx-auto max-w-6xl border-x border-(--line) px-6 py-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded border border-(--line) bg-(--text)/[0.03] px-3 py-1 font-mono text-[11px] text-(--muted)">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
                  {data.heroBadge}
                </div>
                <h1
                  className="mt-6 text-4xl font-bold tracking-tight text-(--text) sm:text-6xl"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {data.heroHeadline}
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
                  {data.heroSubheadline}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <SiteLink
                    to="primary"
                    className="inline-flex items-center gap-2 rounded-md px-5 min-h-11 py-3 font-mono text-xs font-bold"
                    style={solid(accent, "dark")}
                  >
                    {data.primaryCta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </SiteLink>
                  <SiteLink
                    to="secondary"
                    className="inline-flex items-center gap-2 rounded-md border border-(--line) px-5 min-h-11 py-3 font-mono text-xs text-(--muted) hover:border-(--muted)"
                  >
                    {data.secondaryCta}
                  </SiteLink>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-(--line) bg-(--surface) font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-(--line) px-4 py-2.5 text-[11px] text-(--muted)">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5" style={{ color: accentText }} />
                      client.ts
                    </span>
                    <span>STATUS: ONLINE</span>
                  </div>
                  <pre className="overflow-x-auto p-5 leading-relaxed text-(--muted)">
                    <code>{`import { createClient } from "${data.logoText.toLowerCase()}";

    const app = createClient({
      region: "global-edge",
      guardrails: true,
    });

    const res = await app.run({
      workflow: "${data.businessName.toLowerCase().replace(/\s+/g, "-")}",
      latencyTargetMs: 40,
    });

    console.log(res.status); // "200 OK"`}</code>
                  </pre>
                </div>
              </div>
            </div>
          </section>
          {/* Hairline Telemetry Strip */}
          <section className="border-y border-(--line)">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-(--line) border-x border-(--line) sm:grid-cols-4 sm:divide-y-0">
              {data.stats.map((s, i) => (
                <div key={i} className="p-6">
                  <div className="font-mono text-2xl font-bold sm:text-3xl" style={{ color: accentText }}>
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-(--muted) uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
          <ListRows heading />
          <PlansSheet heading />
        </>
      }
    />
  );
}
