"use client";

import React, { useSyncExternalStore } from "react";
import { Moon, Plus, Sun } from "lucide-react";
import { BusinessData } from "../../lib/templates/types";
import { isDark, readable, solid } from "./site/color";

export { readable, solid };

export interface Palette {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  line: string;
}

/** Colors, type and shapes of a template. */
export interface TemplateTheme extends Palette {
  /** Overall drawing style: hairlines, rounded cards, heavy borders, or a mono grid. */
  look: "editorial" | "soft" | "bold" | "technical";
  accent: string;
  headingFont: string;
  headingClass: string;
  /** Tailwind max-width class used by the template's own sections. */
  width: string;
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
  const dark = isDark(theme.bg);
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
    <a href={`mailto:${email}`} className="-my-3 inline-block py-3 underline-offset-4 hover:underline">
      {email}
    </a>
  );
}

export function PhoneLink({ phone }: { phone: string }) {
  return (
    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="-my-3 inline-block py-3 underline-offset-4 hover:underline">
      {phone}
    </a>
  );
}

/* ---------- Section parts ---------- */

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

/* ---------- FAQ ---------- */

export function FaqSection({
  data,
  theme,
  bare = false,
}: {
  data: BusinessData;
  theme: TemplateTheme;
  /** Without its own heading, for the FAQ page. */
  bare?: boolean;
}) {
  if (data.faqs.length === 0) return null;
  const heavy = theme.look === "bold";
  const cards = theme.look === "soft";
  return (
    <section
      id="faq"
      className={`${bare ? "pb-24" : "py-20 lg:py-24"}`}
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <div className={`mx-auto grid w-full gap-10 px-6 lg:grid-cols-12 lg:gap-16 ${theme.width}`}>
        {!bare && (
          <div className="lg:col-span-4">
            <Heading theme={theme}>Good to know</Heading>
          </div>
        )}
        <div
          className={`${bare ? "lg:col-span-12" : "lg:col-span-8"} ${cards ? "space-y-3" : heavy ? "border-t-2" : "border-t"}`}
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
