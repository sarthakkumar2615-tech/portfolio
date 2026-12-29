"use client";
import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ThemeToggle } from "./ThemeToggle";

const ids = portfolio.nav.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const link = (id: string) =>
    `block rounded-full px-3 py-1.5 text-sm transition-colors ${active === id ? "bg-fg text-bg" : "text-muted hover:text-fg"}`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
          <a href="#top" className="font-display text-xl">{portfolio.name}</a>
          <ul className="hidden items-center gap-1 md:flex">
            {portfolio.nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className={link(n.id)}>{n.label}</a></li>
            ))}
            <li className="ml-2"><ThemeToggle /></li>
          </ul>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)} className="rounded-full border border-line px-4 py-1.5 text-sm">
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : undefined}
            className="fixed inset-x-0 top-16 z-[60] max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-bg/95 shadow-lg backdrop-blur md:hidden"
          >
            <ul className="container-x py-2">
              {portfolio.nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => window.setTimeout(() => setOpen(false), 0)}
                    className={`my-1 flex min-h-11 items-center rounded-full px-3 text-base transition-colors ${active === n.id ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
