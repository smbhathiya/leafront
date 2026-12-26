"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Menu, Moon, Plus, Sun, X } from "lucide-react";
import { BusinessData } from "../../lib/templates/types";

export interface Palette {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  line: string;
}

/**
 * Sections every template needs (story, reviews, FAQ, contact, mobile menu),
 * drawn in the template's own colors, type and shapes.
 */
export interface TemplateTheme extends Palette {
  /** Overall drawing style: hairlines, rounded cards, heavy borders, or a mono grid. */
  look: "editorial" | "soft" | "bold" | "technical";
  accent: string;
  headingFont: string;
  headingClass: string;
  /** Tailwind max-width class used by the template's own sections. */
  width: string;
}

export interface NavLink {
  label: string;
  href: string;
}

/* ---------- Color: keeps any accent the owner picks readable ---------- */

type Rgb = [number, number, number];

function toRgb(hex: string): Rgb {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  return Number.isNaN(n) || h.length < 6 ? [120, 120, 120] : [n >> 16, (n >> 8) & 255, n & 255];
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function shiftUntil(color: Rgb, against: Rgb, toward: Rgb, min: number): string {
  let out = color;
  for (let t = 0; t <= 1 && contrast(out, against) < min; t += 0.04) {
    out = color.map((c, i) => Math.round(c + (toward[i] - c) * t)) as Rgb;
  }
  return `rgb(${out.join(", ")})`;
}

/** The accent, lightened or darkened only as far as needed to read as text on `bg`. */
export function readable(accent: string, bg: string, min = 5.4): string {
  const against = toRgb(bg);
  const toward: Rgb = luminance(against) > 0.3 ? [0, 0, 0] : [255, 255, 255];
  return shiftUntil(toRgb(accent), against, toward, min);
}

/** Accent fill with a label color that is always legible on it. */
export function solid(accent: string, label: "light" | "dark" = "light") {
  const fill = toRgb(accent);
  const white: Rgb = [255, 255, 255];
  const ink: Rgb = [12, 12, 14];
  if (label === "dark" && contrast(fill, ink) >= 4.5) {
    return { backgroundColor: accent, color: "#0C0C0E" };
  }
  if (contrast(fill, white) < 3) return { backgroundColor: accent, color: "#0C0C0E" };
  return { backgroundColor: shiftUntil(fill, white, [0, 0, 0], 4.6), color: "#FFFFFF" };
}

/* ---------- Light and dark ---------- */

type Mode = "light" | "dark";
const MODE_KEY = "color-mode";
const MODE_EVENT = "color-mode-change";

function subscribeToMode(onChange: () => void) {
  window.addEventListener(MODE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(MODE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * For templates with both palettes. "both" opens dark and lets the visitor
 * switch, remembering the choice; "light" and "dark" fix the palette.
 */
export function useMode(appearance: BusinessData["appearance"] = "both") {
  const saved = useSyncExternalStore(
    subscribeToMode,
    () => window.localStorage.getItem(MODE_KEY),
    () => null
  );
  const switchable = appearance === "both";
  const current: Mode = switchable ? (saved === "light" ? "light" : "dark") : appearance;
  function toggle() {
    window.localStorage.setItem(MODE_KEY, current === "dark" ? "light" : "dark");
    window.dispatchEvent(new Event(MODE_EVENT));
  }
  return { current, switchable, toggle };
}

export function ModeToggle({ current, switchable, toggle }: ReturnType<typeof useMode>) {
  if (!switchable) return null;
  const Icon = current === "dark" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={current === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-11 w-11 items-center justify-center"
    >
      <Icon className="h-[18px] w-[18px]" />
    </button>
  );
}

/** Exposes the palette to the template's Tailwind classes, e.g. bg-(--surface). */
export function themeVars(theme: TemplateTheme) {
  const dark = luminance(toRgb(theme.bg)) < 0.3;
  return {
    "--bg": theme.bg,
    "--surface": theme.surface,
    "--text": theme.text,
    "--muted": theme.muted,
    "--line": theme.line,
    "--highlight": dark ? "#FCD34D" : "#92400E",
    colorScheme: dark ? "dark" : "light",
  } as React.CSSProperties;
}

/* ---------- Links ---------- */

export function EmailLink({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className="-my-2 inline-block py-2 underline-offset-4 hover:underline">
      {email}
    </a>
  );
}

export function PhoneLink({ phone }: { phone: string }) {
  return (
    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="-my-2 inline-block py-2 underline-offset-4 hover:underline">
      {phone}
    </a>
  );
}

/* ---------- Mobile menu ---------- */

export function MobileMenu({
  theme,
  links,
  cta,
}: {
  theme: TemplateTheme;
  links: NavLink[];
  cta: NavLink;
}) {
  const [open, setOpen] = useState(false);
  const Icon = open ? X : Menu;
  return (
    <div className="md:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2.5 flex h-11 w-11 items-center justify-center"
      >
        <Icon className="h-5 w-5" />
      </button>
      {open && (
        <div
          className="absolute inset-x-0 top-full z-50 border-y px-6 pt-2 pb-6"
          style={{ backgroundColor: theme.bg, borderColor: theme.line, color: theme.text }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b py-3.5 text-base font-medium"
              style={{ borderColor: theme.line }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={cta.href}
            onClick={() => setOpen(false)}
            className={`mt-5 block py-3.5 text-center text-sm font-semibold ${corner(theme)}`}
            style={solid(theme.accent)}
          >
            {cta.label}
          </a>
        </div>
      )}
    </div>
  );
}

/* ---------- Section parts ---------- */

function corner(theme: TemplateTheme) {
  return { editorial: "", soft: "rounded-2xl", bold: "", technical: "rounded-md" }[theme.look];
}

function Label({ theme, bg, children }: { theme: TemplateTheme; bg: string; children: React.ReactNode }) {
  const style = {
    editorial: "text-xs tracking-[0.18em] uppercase",
    soft: "text-sm font-semibold",
    bold: "text-xs font-bold tracking-widest uppercase",
    technical: "font-mono text-xs uppercase",
  }[theme.look];
  return (
    <p className={style} style={{ color: readable(theme.accent, bg) }}>
      {children}
    </p>
  );
}

function Heading({ theme, children }: { theme: TemplateTheme; children: React.ReactNode }) {
  return (
    <h2
      className={`leading-tight text-balance ${theme.headingClass}`}
      style={{ fontFamily: theme.headingFont }}
    >
      {children}
    </h2>
  );
}

/* ---------- Story ---------- */

export function StorySection({
  data,
  theme,
  id = "about",
  image = false,
}: {
  data: BusinessData;
  theme: TemplateTheme;
  id?: string;
  /** Show the secondary photo, for templates that don't use it elsewhere. */
  image?: boolean;
}) {
  const photo = image && data.secondaryImage;
  return (
    <section
      id={id}
      className="px-6 py-20 lg:py-24"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <div
        className={`mx-auto grid gap-10 lg:grid-cols-12 lg:gap-16 ${theme.width} ${photo ? "items-center" : ""}`}
      >
        {photo && (
          <img
            src={data.secondaryImage}
            alt=""
            className={`h-72 w-full object-cover sm:h-96 lg:order-2 lg:col-span-6 ${
              theme.look === "soft" ? "rounded-3xl" : corner(theme)
            } ${theme.look === "bold" ? "border-2" : ""}`}
            style={{ borderColor: theme.line }}
          />
        )}
        <div className={photo ? "lg:col-span-6" : "contents"}>
          <div className={photo ? "" : "lg:col-span-6"}>
            <Label theme={theme} bg={theme.bg}>
              {data.aboutLabel}
            </Label>
            <div className="mt-3">
              <Heading theme={theme}>{data.aboutHeadline}</Heading>
            </div>
          </div>
          <p
            className={`max-w-[62ch] text-base leading-relaxed lg:text-lg ${
              photo ? "mt-6" : "lg:col-span-6 lg:pt-8"
            }`}
            style={{ color: theme.muted }}
          >
            {data.aboutDescription}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reviews ---------- */

export function ReviewsSection({ data, theme }: { data: BusinessData; theme: TemplateTheme }) {
  if (data.testimonials.length === 0) return null;
  const single = data.testimonials.length === 1;

  const item = {
    editorial: "border-t pt-8",
    soft: "rounded-3xl p-8 sm:p-10",
    bold: "border-2 p-8",
    technical: "border p-8",
  }[theme.look];
  const quote = {
    editorial: "text-2xl leading-snug sm:text-3xl",
    soft: "text-lg leading-relaxed sm:text-xl",
    bold: "text-xl leading-snug font-bold sm:text-2xl",
    technical: "text-base leading-relaxed sm:text-lg",
  }[theme.look];

  return (
    <section
      id="reviews"
      aria-label="Reviews"
      className="px-6 py-20 lg:py-24"
      style={{ backgroundColor: theme.surface, color: theme.text }}
    >
      <div
        className={`mx-auto grid ${single ? "" : "md:grid-cols-2"} ${theme.width} ${
          theme.look === "technical" ? "gap-px" : theme.look === "editorial" ? "gap-12" : "gap-6"
        }`}
      >
        {data.testimonials.map((t) => (
          <figure
            key={t.id}
            className={`flex flex-col justify-between gap-8 ${item}`}
            style={{
              borderColor: theme.line,
              backgroundColor: theme.look === "editorial" ? undefined : theme.bg,
            }}
          >
            <blockquote
              className={quote}
              style={theme.look === "editorial" ? { fontFamily: theme.headingFont } : undefined}
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className={`text-sm ${theme.look === "technical" ? "font-mono" : ""}`}>
              <span className="block font-semibold">{t.author}</span>
              <span style={{ color: theme.muted }}>
                {[t.role, t.company].filter(Boolean).join(", ")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function FaqSection({ data, theme }: { data: BusinessData; theme: TemplateTheme }) {
  if (data.faqs.length === 0) return null;
  const heavy = theme.look === "bold";
  const cards = theme.look === "soft";
  return (
    <section
      id="faq"
      className="px-6 py-20 lg:py-24"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <div className={`mx-auto grid gap-10 lg:grid-cols-12 lg:gap-16 ${theme.width}`}>
        <div className="lg:col-span-4">
          <Heading theme={theme}>Good to know</Heading>
        </div>
        <div
          className={`lg:col-span-8 ${cards ? "space-y-3" : heavy ? "border-t-2" : "border-t"}`}
          style={{ borderColor: theme.line }}
        >
          {data.faqs.map((faq) => (
            <details
              key={faq.id}
              className={`group ${cards ? "rounded-2xl px-6" : heavy ? "border-b-2" : "border-b"}`}
              style={{
                borderColor: theme.line,
                backgroundColor: cards ? theme.surface : undefined,
              }}
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" />
              </summary>
              <p
                className="max-w-[62ch] pb-6 text-sm leading-relaxed sm:text-base"
                style={{ color: theme.muted }}
              >
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */

export function ContactSection({
  data,
  theme,
  id = "contact",
}: {
  data: BusinessData;
  theme: TemplateTheme;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="px-6 py-20 lg:py-24"
      style={{ backgroundColor: theme.surface, color: theme.text }}
    >
      <div className={`mx-auto grid gap-12 lg:grid-cols-12 lg:gap-16 ${theme.width}`}>
        <div className="lg:col-span-7">
          <Heading theme={theme}>{data.ctaHeadline}</Heading>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed" style={{ color: theme.muted }}>
            {data.ctaSubheadline}
          </p>
          <a
            href={`mailto:${data.email}`}
            className={`mt-8 inline-flex min-h-12 items-center px-7 text-sm font-semibold ${corner(theme)}`}
            style={solid(theme.accent)}
          >
            {data.primaryCta}
          </a>
        </div>
        <address
          className={`space-y-2 text-sm leading-relaxed not-italic lg:col-span-5 lg:pt-2 ${
            theme.look === "technical" ? "font-mono" : ""
          }`}
        >
          <div className="flex min-h-11 items-center">
            <EmailLink email={data.email} />
          </div>
          <div className="flex min-h-11 items-center">
            <PhoneLink phone={data.phone} />
          </div>
          <div style={{ color: theme.muted }}>{data.address}</div>
          <div style={{ color: theme.muted }}>{data.hours}</div>
        </address>
      </div>
    </section>
  );
}

/* ---------- Last line of the page ---------- */

const SOCIAL_LABELS: Record<keyof BusinessData["socials"], string> = {
  website: "Website",
  twitter: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
};

export function SiteBase({
  data,
  theme,
  show = [],
}: {
  data: BusinessData;
  theme: TemplateTheme;
  /** Contact details the template's own footer leaves out. */
  show?: ("email" | "phone" | "address" | "hours")[];
}) {
  const socials = (Object.keys(SOCIAL_LABELS) as (keyof BusinessData["socials"])[]).filter(
    (key) => data.socials[key]
  );
  return (
    <div
      className="border-t px-6 py-6 text-sm"
      style={{ backgroundColor: theme.bg, borderColor: theme.line, color: theme.muted }}
    >
      <div
        className={`mx-auto flex flex-col gap-x-8 gap-y-3 md:flex-row md:items-center md:justify-between ${theme.width}`}
      >
        <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap">
          <span>{data.tagline}</span>
          {show.includes("email") && <EmailLink email={data.email} />}
          {show.includes("phone") && <PhoneLink phone={data.phone} />}
          {show.includes("address") && <span>{data.address}</span>}
          {show.includes("hours") && <span>{data.hours}</span>}
        </div>
        {socials.length > 0 && (
          <div className="flex flex-wrap gap-x-5">
            {socials.map((key) => (
              <a
                key={key}
                href={data.socials[key]}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline md:min-h-6"
              >
                {SOCIAL_LABELS[key]}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
