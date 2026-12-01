"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Moon, Sun, Command } from "lucide-react";
import { useTheme } from "next-themes";
import CommandMenu from "./command-menu";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration guard
  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid size-8 place-items-center rounded-lg text-muted hover:bg-accent-soft hover:text-fg transition-colors"
    >
      {mounted ? dark ? <Sun className="size-4" /> : <Moon className="size-4" /> : <span className="size-4" />}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors ${
          scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5 sm:px-6">
          <Link href="/" className="font-serif text-2xl leading-none tracking-tight">
            raghu<span className="text-accent">.</span>
          </Link>
          <div className="flex items-center gap-1">
            <ul className="mr-1 hidden items-center gap-1 sm:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="rounded-lg px-2.5 py-1.5 text-sm text-muted hover:text-fg transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open command menu"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-line px-2 text-xs text-muted hover:text-fg transition-colors"
            >
              <Command className="size-3.5" />
              <span className="hidden sm:inline">Ctrl K</span>
              <span className="sm:hidden">Menu</span>
            </button>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <CommandMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
