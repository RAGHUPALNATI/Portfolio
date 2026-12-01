"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  Home, FolderGit2, PenLine, Mail, FileText, Copy, SunMoon, Briefcase, Search,
} from "lucide-react";
import { site } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

type Item = { label: string; group: string; icon: React.ReactNode; run: () => void };

export default function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(() => {
    const go = (href: string) => () => { router.push(href); onClose(); };
    const ext = (href: string) => () => { window.open(href, "_blank", "noopener"); onClose(); };
    return [
      { group: "Go to", label: "Home", icon: <Home />, run: go("/") },
      { group: "Go to", label: "Work & journey", icon: <Briefcase />, run: go("/#work") },
      { group: "Go to", label: "Projects", icon: <FolderGit2 />, run: go("/#projects") },
      { group: "Go to", label: "Blog", icon: <PenLine />, run: go("/blog") },
      { group: "Go to", label: "Hire me / Contact", icon: <Mail />, run: go("/#contact") },
      { group: "Links", label: "Resume (PDF)", icon: <FileText />, run: ext(site.resume) },
      { group: "Links", label: "GitHub", icon: <GitHubIcon />, run: ext(site.socials.github) },
      { group: "Links", label: "LinkedIn", icon: <LinkedInIcon />, run: ext(site.socials.linkedin) },
      {
        group: "Actions", label: "Copy email address", icon: <Copy />,
        run: () => {
          navigator.clipboard?.writeText(site.email);
          setToast("Email copied");
          setTimeout(() => { setToast(""); onClose(); }, 700);
        },
      },
      {
        group: "Actions", label: "Toggle light / dark", icon: <SunMoon />,
        run: () => { setTheme(resolvedTheme === "dark" ? "light" : "dark"); onClose(); },
      },
    ];
  }, [router, onClose, resolvedTheme, setTheme]);

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset menu each time it opens
    setQ(""); setActive(0);
    setTimeout(() => input.current?.focus(), 10);
  }, [open]);

  if (!open) return null;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter") filtered[active]?.run();
  };

  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm fade" onClick={onClose}>
      <div
        role="dialog"
        aria-label="Command menu"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKey}
        className="mx-auto mt-[14vh] w-[92%] max-w-md overflow-hidden rounded-2xl border border-line bg-card shadow-2xl rise"
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <Search className="size-4 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            placeholder="Type a command or search…"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 text-[10px] text-muted">ESC</kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results.</li>}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.label}>
                {header && <div className="px-3 pb-1 pt-2 text-[11px] uppercase tracking-wider text-muted">{header}</div>}
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={item.run}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm [&_svg]:size-4 [&_svg]:text-muted ${
                    i === active ? "bg-accent-soft text-fg" : "text-fg/90"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
        {toast && <div className="border-t border-line px-4 py-2 text-center text-xs text-accent">{toast}</div>}
      </div>
    </div>
  );
}
