import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Award, Check, Cpu, Sparkles } from "lucide-react";
import { certifications, pilliongo, projects, site } from "@/config/site";
import { StackChips } from "@/components/skill-chip";
import GitHubActivity from "@/components/github-activity";

export const metadata: Metadata = {
  title: "Projects",
  description: "PillionGo — a ride-sharing startup live in production — and other things I've built.",
};

const darkLogos = new Set(["vercel"]);

export default function ProjectsPage() {
  const p = pilliongo;
  return (
    <div className="pt-16 sm:pt-20">
      <p className="text-xs text-muted">Things I&apos;ve built</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">Projects</h1>
      <p className="mt-4 max-w-lg text-muted">
        Apps, websites and backends — built, deployed and kept running by me.
      </p>

      {/* ───────── PillionGo case study ───────── */}
      <article className="rise mt-10 overflow-hidden rounded-2xl border border-line bg-card">
        <div className="relative border-b border-line bg-gradient-to-br from-orange-500/15 via-transparent to-accent/10 p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <Image src={p.logo} alt="PillionGo logo" width={56} height={56} className="rounded-xl shadow-sm" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight">{p.name}</h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="relative flex size-1.5">
                    <span className="ping-slow absolute inline-flex size-full rounded-full bg-emerald-500" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                  </span>
                  Live in production
                </span>
                <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">Startup · Founder</span>
              </div>
              <p className="mt-0.5 text-sm text-muted">{p.tagline}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{p.summary}</p>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* where it runs */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted">Where it runs</h3>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {p.live.map((l) => (
                <a
                  key={l.what}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-line bg-bg p-3 transition-colors hover:border-muted/50"
                >
                  <div className="flex items-center gap-2 text-xs text-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG logo */}
                    <img src={`/skills/${l.icon}.svg`} alt="" className={`size-3.5 ${darkLogos.has(l.icon) ? "dark:invert" : ""}`} />
                    {l.what}
                  </div>
                  <p className="mt-1 flex items-center gap-1 font-medium">
                    {l.where} <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                  <p className="text-xs text-muted">{l.host}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                <Sparkles className="size-3.5" /> What people can do
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-1 size-3.5 shrink-0 text-emerald-500" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                <Cpu className="size-3.5" /> Under the hood
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed">
                {p.engineering.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-1 size-3.5 shrink-0 text-accent" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <StackChips stack={p.stack} />

          <div className="flex flex-wrap gap-2 border-t border-line pt-5">
            {p.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={
                  i === 0
                    ? "inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-3.5 text-sm font-medium text-bg hover:opacity-90"
                    : "inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3.5 text-sm hover:bg-accent-soft"
                }
              >
                {l.label} <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      </article>

      {/* ───────── Other projects ───────── */}
      <h2 className="mt-14 text-xl font-bold tracking-tight">More projects</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {projects.map((x) => (
          <article key={x.title} className="flex flex-col rounded-xl border border-line bg-card p-4 transition-colors hover:border-muted/50">
            <div className="flex items-center gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft font-bold text-accent">
                {x.title[0]}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-semibold leading-tight">{x.title}</h3>
                <p className="text-xs text-muted">{x.when}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{x.summary}</p>
            {x.points.length > 0 && (
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {x.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-3">
              <StackChips stack={x.stack} />
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-4">
              {x.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith("/") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-sm font-medium underline-offset-4 hover:underline"
                >
                  {l.label} <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* ───────── Extras: certifications + GitHub ───────── */}
      <div id="extras" className="mt-16 scroll-mt-20 border-t border-line pt-12">
        <p className="text-xs text-muted">Beyond the projects</p>
        <h2 className="mt-1 text-xl font-bold tracking-tight">Certifications</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.title} className="flex items-start gap-3 rounded-lg border border-line bg-card p-3">
              <Award className="mt-0.5 size-4 shrink-0 text-muted" />
              <div>
                <p className="text-sm font-medium leading-snug">{c.title}</p>
                <p className="text-xs text-muted">
                  {c.by} · {c.when}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-muted">@{site.socials.githubUser}&apos;s coding over the past year</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight">GitHub Activity</h2>
          </div>
          <a href={site.socials.github} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-fg">
            View profile ↗
          </a>
        </div>
        <div className="mt-4">
          <GitHubActivity />
        </div>
      </div>
    </div>
  );
}
