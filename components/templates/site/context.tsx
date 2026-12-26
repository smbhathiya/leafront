"use client";

import React, { createContext, useContext } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BusinessData, OfferingItem } from "../../../lib/templates/types";
import { TemplateTheme, readable, solid } from "../shared";
import { PageId, SitePage, hasDetails, itemPath, pathOf } from "./pages";

/* ---------- Where links lead ---------- */

interface Routing {
  /** Put in front of every address, for sites shown under another address. */
  base: string;
}

const RoutingContext = createContext<Routing>({ base: "" });
export const RoutingProvider = RoutingContext.Provider;

type LinkProps = Omit<React.ComponentProps<"a">, "href">;

export function PathLink({ path, ...props }: LinkProps & { path: string }) {
  const { base } = useContext(RoutingContext);
  return <Link {...props} href={`${base}${path === "/" && base ? "" : path}`} />;
}

/* ---------- The site being drawn ---------- */

export interface Site {
  data: BusinessData;
  theme: TemplateTheme;
  page: SitePage;
  logo: React.ReactNode;
  /** Type styles of the menu links. */
  navClass: string;
  toggle: React.ReactNode;
}

const SiteContext = createContext<Site | null>(null);
export const SiteProvider = SiteContext.Provider;

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside SiteShell");
  return site;
}

/** Link to a main page, or to where the primary or secondary button leads. */
export function SiteLink({ to, ...props }: LinkProps & { to: PageId | "primary" | "secondary" }) {
  const { data } = useSite();
  return <PathLink {...props} path={pathOf(data, to)} />;
}

/** Link to an offering's own page. Plain text when the site has no such pages. */
export function ItemLink({ item, className, children, ...props }: LinkProps & { item: OfferingItem }) {
  const { data } = useSite();
  if (!hasDetails(data)) return <span className={className}>{children}</span>;
  return (
    <PathLink
      {...props}
      path={itemPath(data, item)}
      className={className ?? "underline-offset-4 hover:underline"}
    >
      {children}
    </PathLink>
  );
}

/* ---------- Parts drawn in the template's own style ---------- */

export function useStyle() {
  const { theme } = useSite();
  const { look } = theme;
  return {
    look,
    wrap: `mx-auto w-full px-6 ${theme.width}`,
    /** Corners of photos and panels. */
    round: { editorial: "", soft: "rounded-3xl", bold: "", technical: "rounded-lg" }[look],
    button: { editorial: "", soft: "rounded-full", bold: "", technical: "rounded-md" }[look],
    rule: look === "bold" ? "border-t-2 border-(--line)" : "border-t border-(--line)",
    outline: look === "bold" ? "border-2 border-(--line)" : "border border-(--line)",
    panel: {
      editorial: "border border-(--line)",
      soft: "rounded-3xl bg-(--surface)",
      bold: "border-2 border-(--line)",
      technical: "rounded-lg border border-(--line) bg-(--surface)",
    }[look],
    small: {
      editorial: "text-xs tracking-[0.16em] uppercase",
      soft: "text-sm font-semibold",
      bold: "text-xs font-bold tracking-widest uppercase",
      technical: "font-mono text-xs uppercase",
    }[look],
  };
}

/** Set sizes here, not in className: two text sizes on one element don't override reliably. */
const SIZES = {
  xl: ["text-5xl sm:text-6xl lg:text-7xl", "text-[clamp(1.25rem,5.9vw,5rem)]"],
  lg: ["text-4xl sm:text-5xl lg:text-6xl", "text-[clamp(1.25rem,5vw,3.75rem)]"],
  // "lg" for half-width columns, from roomy to tight
  half: ["text-4xl sm:text-5xl xl:text-6xl", "text-[clamp(1.25rem,5vw,3.75rem)] lg:text-5xl xl:text-6xl"],
  detail: ["text-4xl sm:text-5xl", "text-[clamp(1.25rem,5vw,3.75rem)] lg:text-5xl"],
  column: ["text-4xl sm:text-5xl lg:text-3xl xl:text-5xl", "text-[clamp(1.25rem,5vw,3.75rem)] lg:text-3xl xl:text-5xl"],
  md: ["text-3xl sm:text-4xl", "text-xl sm:text-3xl lg:text-4xl"],
  sm: ["text-2xl", "text-lg lg:text-xl"],
  xs: ["text-xl", "text-base lg:text-lg"],
};

export function Title({
  as: Tag = "h2",
  size = "md",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  size?: keyof typeof SIZES;
  className?: string;
  children: React.ReactNode;
}) {
  const { theme } = useSite();
  // Keeps the weight and case of the template's headings, with a size to fit.
  const face = theme.headingClass.replace(/\S*text-\S+/g, "");
  return (
    <Tag
      className={`leading-[1.08] text-balance ${face} ${SIZES[size][theme.look === "bold" ? 1 : 0]} ${className}`}
      style={{ fontFamily: theme.headingFont }}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { small } = useStyle();
  return <p className={`${small} text-(--accent-text) ${className}`}>{children}</p>;
}

export function Button({
  to,
  path,
  plain = false,
  children,
}: {
  to?: PageId | "primary" | "secondary";
  path?: string;
  plain?: boolean;
  children: React.ReactNode;
}) {
  const { data, theme } = useSite();
  const { button, outline } = useStyle();
  return (
    <PathLink
      path={path ?? pathOf(data, to ?? "primary")}
      className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-semibold transition hover:opacity-85 ${button} ${
        plain ? `${outline} bg-(--bg) text-(--text)` : ""
      }`}
      style={plain ? undefined : solid(theme.accent)}
    >
      {children}
    </PathLink>
  );
}

export function TextLink({ path, children }: { path: string; children: React.ReactNode }) {
  return (
    <PathLink
      path={path}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--accent-text) underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </PathLink>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  first = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  /** The large photo at the top of a page, loaded before anything else. */
  first?: boolean;
}) {
  const { round } = useStyle();
  if (!src) return <div className={`bg-(--surface) ${round} ${className}`} />;
  return (
    <img
      src={src}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      className={`block object-cover ${round} ${className}`}
    />
  );
}

export function accentOn(theme: TemplateTheme, bg: string) {
  return readable(theme.accent, bg);
}
