"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { EmailLink, PhoneLink, solid } from "../shared";
import { PathLink, SiteLink, useSite, useStyle } from "./context";
import { mainPages, pathOf } from "./pages";

/** Menu links. The page behind the main button is left out when `short` is set. */
function useMenu(short = false) {
  const { data, page } = useSite();
  const main = pathOf(data, "primary");
  return mainPages(data)
    .filter((p) => p.id !== "home" && p.id !== "faq" && !(short && p.path === main && p.id === "contact"))
    .map((p) => ({ ...p, current: p.id === page.id }));
}

function Logo() {
  const { logo, data } = useSite();
  return (
    <PathLink path="/" aria-label={`${data.businessName} home`} className="flex min-h-11 items-center">
      {logo}
    </PathLink>
  );
}

function MenuLinks({ className = "", short = false }: { className?: string; short?: boolean }) {
  const { navClass } = useSite();
  return (
    <>
      {useMenu(short).map((p) => (
        <PathLink
          key={p.path}
          path={p.path}
          aria-current={p.current ? "page" : undefined}
          className={`py-3 whitespace-nowrap underline-offset-8 hover:text-(--text) hover:underline ${navClass} ${
            p.current ? "text-(--text) underline" : "text-(--muted)"
          } ${className}`}
        >
          {p.label}
        </PathLink>
      ))}
    </>
  );
}

function Action({ className = "" }: { className?: string }) {
  const { data, theme } = useSite();
  const { button } = useStyle();
  return (
    <SiteLink
      to="primary"
      className={`min-h-11 shrink-0 items-center px-5 text-[13px] font-semibold whitespace-nowrap transition hover:opacity-85 ${button} ${className}`}
      style={solid(theme.accent)}
    >
      {data.primaryCta}
    </SiteLink>
  );
}

/** Menu for small screens, opened by a button. `always` keeps it on large ones. */
function Drawer({ always = false }: { always?: boolean }) {
  const { data, theme, page } = useSite();
  const { rule } = useStyle();
  // Remembers the page it was opened on, so moving to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === page.path;
  const Icon = open ? X : Menu;
  return (
    <div className={always ? "" : "lg:hidden"} onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpenOn(open ? null : page.path)}
        className="flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm font-semibold"
      >
        <span className={always ? "" : "sr-only"}>{open ? "Close" : "Menu"}</span>
        <Icon className="h-5 w-5" />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-(--line) bg-(--bg) px-6 py-6 text-(--text)">
          <nav aria-label="Main" className={`mx-auto ${theme.width}`}>
            {mainPages(data).map((p, i) => (
              <PathLink
                key={p.path}
                path={p.path}
                aria-current={p.id === page.id ? "page" : undefined}
                onClick={() => setOpenOn(null)}
                className={`block py-3 ${i ? rule : ""} ${
                  always ? "text-3xl sm:text-5xl" : "text-lg font-medium"
                } hover:text-(--accent-text)`}
                style={always ? { fontFamily: theme.headingFont } : undefined}
              >
                {p.label}
              </PathLink>
            ))}
            <Action className="mt-5 inline-flex" />
          </nav>
        </div>
      )}
    </div>
  );
}

/** Logo left, links and button right. */
export function HeaderBar() {
  const { toggle } = useSite();
  const { wrap } = useStyle();
  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg)">
      <div className={`flex h-[72px] items-center gap-8 ${wrap}`}>
        <Logo />
        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 lg:flex">
          <MenuLinks short />
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {toggle}
          <Action className="hidden sm:inline-flex" />
          <Drawer />
        </div>
      </div>
    </header>
  );
}

/** Links either side of a centered logo. */
export function HeaderSplit() {
  const { toggle } = useSite();
  return (
    <header className="relative z-40 border-b border-(--line) bg-(--bg)">
      <div className="mx-auto grid min-h-20 max-w-7xl grid-cols-[1fr_auto] items-center gap-6 px-6 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          <MenuLinks short />
        </nav>
        <Logo />
        <div className="flex items-center justify-end gap-2">
          {toggle}
          <Action className="hidden sm:inline-flex" />
          <Drawer />
        </div>
      </div>
    </header>
  );
}

/** Large centered logo with the links on their own line below. */
export function HeaderStacked() {
  const { toggle, data } = useSite();
  return (
    <header className="relative z-40 border-b border-(--line) bg-(--bg)">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-3 pb-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:pt-7 lg:pb-3">
        <span className="hidden text-sm text-(--muted) lg:block">
          <PhoneLink phone={data.phone} />
        </span>
        <div className="lg:origin-center lg:scale-125">
          <Logo />
        </div>
        <div className="flex items-center justify-end gap-1">
          {toggle}
          <Action className="hidden sm:inline-flex" />
          <Drawer />
        </div>
      </div>
      <nav aria-label="Main" className="hidden justify-center gap-10 pb-2 lg:flex">
        <MenuLinks />
      </nav>
    </header>
  );
}

/** Rounded bar floating over the page. */
export function HeaderFloating() {
  const { toggle } = useSite();
  return (
    <header className="sticky top-3 z-40 px-3">
      <div className="relative mx-auto flex min-h-16 max-w-5xl items-center gap-6 rounded-2xl border border-(--line) bg-(--bg) pr-2.5 pl-5 shadow-lg shadow-black/10">
        <Logo />
        <nav aria-label="Main" className="mx-auto hidden items-center gap-6 lg:flex">
          <MenuLinks short />
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          {toggle}
          <Action className="hidden rounded-xl! sm:inline-flex" />
          <Drawer />
        </div>
      </div>
    </header>
  );
}

/** Contact line on top, menu underneath. */
export function HeaderUtility() {
  const { toggle, data } = useSite();
  return (
    <header className="relative z-40 bg-(--bg)">
      <div className="hidden bg-(--surface) lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-[13px] text-(--muted)">
          <span>{data.hours}</span>
          <span className="flex gap-7">
            <PhoneLink phone={data.phone} />
            <EmailLink email={data.email} />
          </span>
        </div>
      </div>
      <div className="border-b border-(--line)">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center gap-10 px-6">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            <MenuLinks short />
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {toggle}
            <Action className="hidden sm:inline-flex" />
            <Drawer />
          </div>
        </div>
      </div>
    </header>
  );
}

/** Logo and a menu button only. The menu opens over the page in large type. */
export function HeaderOverlay() {
  const { toggle } = useSite();
  return (
    <header className="sticky top-0 z-40 bg-(--bg)">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between px-6">
        <Logo />
        <div className="flex items-center gap-3">
          {toggle}
          <Drawer always />
        </div>
      </div>
    </header>
  );
}

/** Full-width row of equal cells, like tabs. */
export function HeaderCells() {
  const { toggle, navClass, theme, data } = useSite();
  const { look } = useStyle();
  const b = look === "bold" ? "border-b-2" : "border-b";
  const l = look === "bold" ? "border-l-2" : "border-l";
  return (
    <header className={`relative z-40 ${b} border-(--line) bg-(--bg)`}>
      <div className="flex min-h-[72px] items-stretch">
        <div className="flex flex-1 items-center px-6 lg:flex-[1.6]">
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden flex-[3] items-stretch lg:flex">
          {useMenu(true).map((p) => (
            <PathLink
              key={p.path}
              path={p.path}
              aria-current={p.current ? "page" : undefined}
              className={`flex flex-1 items-center justify-center px-3 text-center ${l} border-(--line) hover:bg-(--surface) ${navClass} ${
                p.current ? "bg-(--surface) text-(--text)" : "text-(--muted)"
              }`}
            >
              {p.label}
            </PathLink>
          ))}
        </nav>
        <SiteLink
          to="primary"
          className={`hidden flex-1 items-center justify-center px-5 text-center text-[13px] font-semibold sm:flex ${l} border-(--line) hover:opacity-85`}
          style={solid(theme.accent)}
        >
          {data.primaryCta}
        </SiteLink>
        <div className={`flex items-center px-3 ${l} border-(--line) ${toggle ? "" : "lg:hidden"}`}>
          {toggle}
          <Drawer />
        </div>
      </div>
    </header>
  );
}

/** Fixed column on the left of large screens, normal bar on small ones. */
export function HeaderSide() {
  const { toggle, data } = useSite();
  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-(--bg) lg:fixed lg:inset-y-0 lg:left-0 lg:w-60 lg:border-r lg:border-b-0">
      <div className="flex min-h-[72px] items-center justify-between px-6 lg:h-full lg:flex-col lg:items-start lg:overflow-y-auto lg:py-8">
        <Logo />
        <nav aria-label="Main" className="hidden flex-col lg:my-auto lg:flex">
          <MenuLinks />
        </nav>
        <div className="hidden w-full lg:block">
          {toggle && <div className="mb-3 -ml-3">{toggle}</div>}
          <Action className="flex w-full justify-center" />
          <p className="mt-5 text-[13px] leading-relaxed text-(--muted)">
            <PhoneLink phone={data.phone} />
          </p>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          {toggle}
          <Drawer />
        </div>
      </div>
    </header>
  );
}
