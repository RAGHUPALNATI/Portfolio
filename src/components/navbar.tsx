"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Moon, Sun, Search, Cat as CatIcon } from "lucide-react";
import { useTheme } from "next-themes";
import CommandMenu from "./command-menu";
import Cat, { CAT_EVENT, CAT_KEY, catEnabled } from "./cat";
import { site } from "@/config/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: site.resume, label: "Resume", external: true },
];

const iconBtn =
  "grid size-8 place-items-center rounded-lg text-muted hover:bg-accent-soft hover:text-fg transition-colors";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration guard
  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";
  return (
    <button aria-label="Toggle theme" onClick={() => setTheme(dark ? "light" : "dark")} className={iconBtn}>
      {mounted ? dark ? <Sun className="size-4" /> : <Moon className="size-4" /> : <span className="size-4" />}
    </button>
  );
}

function CatToggle() {
  const [on, setOn] = useState(true);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- read saved choice after mount
  useEffect(() => setOn(catEnabled()), []);
  return (
    <button
      aria-label={on ? "Hide the cat" : "Show the cat"}
      title={on ? "Hide the cat" : "Show the cat"}
      onClick={() => {
        const next = !on;
        localStorage.setItem(CAT_KEY, next ? "on" : "off");
        setOn(next);
        window.dispatchEvent(new Event(CAT_EVENT));
      }}
      className={`${iconBtn} hidden sm:grid ${on ? "" : "opacity-50"}`}
    >
      <CatIcon className="size-4" />
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Cat />
      <header className="sticky top-0 z-40 bg-bg/75 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-2xl items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold tracking-tight">
              RAGHU
            </Link>
            <ul className="hidden items-center gap-4 sm:flex">
              {links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href} target="_blank" className="text-sm text-muted hover:text-fg transition-colors">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="text-sm text-muted hover:text-fg transition-colors">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setOpen(true)}
              aria-label="Search (Ctrl K)"
              className="mr-1 flex h-8 items-center gap-2 rounded-lg border border-line bg-card px-2.5 text-xs text-muted hover:text-fg transition-colors"
            >
              <Search className="size-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-line px-1 font-sans text-[10px] sm:inline">Ctrl K</kbd>
            </button>
            <CatToggle />
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <CommandMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
