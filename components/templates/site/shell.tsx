"use client";

import React from "react";
import { BusinessData } from "../../../lib/templates/types";
import { FaqSection, ModeToggle, TemplateTheme, readable, themeVars, useMode } from "../shared";
import { Button, SiteProvider, Title, useSite, useStyle } from "./context";
import { DetailProps } from "./details";
import { ListProps } from "./lists";
import { findPage, mainPages } from "./pages";
import { PlansProps } from "./pricing";

export interface TemplateProps {
  data: BusinessData;
  /** Address of the page to show, e.g. "/" or "/menu". */
  path?: string;
}

/** The layouts a template uses for its menu, footer and inner pages. */
export interface SiteLayout {
  header: React.ComponentType;
  footer: React.ComponentType;
  list: React.ComponentType<ListProps>;
  detail: React.ComponentType<DetailProps>;
  plans: React.ComponentType<PlansProps>;
  about: React.ComponentType;
  contact: React.ComponentType;
  /** How inner pages open. */
  intro?: "left" | "center" | "band" | "columns";
  /** The menu is a fixed column on the left of large screens. */
  side?: boolean;
}

function Intro({ kind, title, text }: { kind: SiteLayout["intro"]; title: string; text?: string }) {
  const { page } = useSite();
  const { wrap, rule } = useStyle();
  if (kind === "center") {
    return (
      <div className="mx-auto max-w-3xl px-6 pt-16 pb-14 text-center lg:pt-24">
        <Title as="h1" size="lg">
          {title}
        </Title>
        {text && <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-(--muted)">{text}</p>}
      </div>
    );
  }
  if (kind === "band") {
    return (
      <div className="mb-16 bg-(--surface) py-16 lg:py-20">
        <div className={wrap}>
          <Title as="h1" size="lg" className="max-w-4xl">
            {title}
          </Title>
          {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-(--muted)">{text}</p>}
        </div>
      </div>
    );
  }
  if (kind === "columns") {
    return (
      <div className={`pt-12 pb-14 lg:pt-16 ${wrap}`}>
        <div className={`grid gap-6 pt-6 lg:grid-cols-[1fr_3fr] ${rule}`}>
          <p className="text-sm text-(--muted)">{page.label}</p>
          <div>
            <Title as="h1" size="lg">
              {title}
            </Title>
            {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-(--muted)">{text}</p>}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`pt-14 pb-14 lg:pt-20 ${wrap}`}>
      <Title as="h1" size="lg" className="max-w-4xl">
        {title}
      </Title>
      {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-(--muted)">{text}</p>}
    </div>
  );
}

function InnerPage({ layout }: { layout: SiteLayout }) {
  const { data, page, theme } = useSite();
  const { list: List, detail: Detail, plans: Plans, about: About, contact: Contact, intro } = layout;
  if (page.item) return <Detail item={page.item} />;
  switch (page.id) {
    case "offerings":
      return (
        <>
          <Intro kind={intro} title={data.offeringsHeadline} text={data.offeringsIntro} />
          <List />
        </>
      );
    case "pricing":
      return (
        <>
          <Intro kind={intro} title={data.pricingHeadline} text={data.pricingIntro} />
          <Plans />
          <FaqSection data={data} theme={theme} />
        </>
      );
    case "about":
      return <About />;
    case "faq":
      return (
        <>
          <Intro kind={intro} title="Questions and answers" text={data.ctaSubheadline} />
          <FaqSection data={data} theme={theme} bare />
        </>
      );
    default:
      return <Contact />;
  }
}

function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-28 text-center">
      <Title as="h1" size="lg">
        This page isn&apos;t here
      </Title>
      <p className="mt-5 mb-8 text-lg text-(--muted)">It may have moved, or the address may be wrong.</p>
      <Button to="home">Go to the home page</Button>
    </div>
  );
}

export default function SiteShell({
  data,
  path = "/",
  theme,
  mode,
  font,
  logo,
  navClass,
  layout,
  home,
}: TemplateProps & {
  theme: TemplateTheme;
  /** Only for templates with a light and a dark palette. */
  mode?: ReturnType<typeof useMode>;
  font: string;
  logo: React.ReactNode;
  navClass: string;
  layout: SiteLayout;
  home: React.ReactNode;
}) {
  const page = findPage(data, path);
  const { header: Header, footer: Footer } = layout;
  const vars = {
    ...themeVars(theme),
    "--accent-text": readable(theme.accent, theme.surface),
    fontFamily: font,
  } as React.CSSProperties;

  return (
    <SiteProvider
      value={{
        data,
        theme,
        page: page ?? mainPages(data)[0],
        logo,
        navClass,
        toggle: mode?.switchable ? <ModeToggle {...mode} /> : null,
      }}
    >
      <div className={`min-h-screen bg-(--bg) break-words text-(--text) ${layout.side ? "lg:pl-60" : ""}`} style={vars}>
        <Header />
        <main>{!page ? <NotFound /> : page.id === "home" ? home : <InnerPage layout={layout} />}</main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
