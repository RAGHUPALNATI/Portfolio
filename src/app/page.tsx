import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Download, Globe, Mail, MapPin, Rocket, Server, Smartphone, Award,
} from "lucide-react";
import { site, services, projects, journey, skills, certifications } from "@/config/site";
import { getPosts } from "@/lib/blog";
import Section from "@/components/section";
import Quote from "@/components/quote";
import PostList from "@/components/post-list";
import GitHubActivity from "@/components/github-activity";
import CopyEmail from "@/components/copy-email";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

const serviceIcons = { smartphone: Smartphone, server: Server, globe: Globe, rocket: Rocket };

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="pt-16 pb-10 sm:pt-24">
        {site.availability.open && (
          <a
            href="#contact"
            className="rise inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-muted hover:text-fg transition-colors"
          >
            <span className="relative flex size-2">
              <span className="ping-slow absolute inline-flex size-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {site.availability.label}
          </a>
        )}

        <h1 className="rise mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl" style={{ animationDelay: "60ms" }}>
          Hi, I&apos;m {site.name.split(" ")[0]} —<br />
          <span className="italic text-accent">I ship apps</span> end to end.
        </h1>

        <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "120ms" }}>
          {site.role}. {site.tagline}
        </p>

        <p className="rise mt-3 flex items-center gap-1.5 text-sm text-muted" style={{ animationDelay: "150ms" }}>
          <MapPin className="size-3.5" /> {site.location}
        </p>

        <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "180ms" }}>
          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-fg px-4 text-sm font-medium text-bg hover:opacity-90 transition-opacity"
          >
            Hire me <ArrowRight className="size-4" />
          </a>
          <a
            href={site.resume}
            target="_blank"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm hover:bg-accent-soft transition-colors"
          >
            <Download className="size-4" /> Resume
          </a>
          <div className="ml-1 flex items-center gap-1">
            <a href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-xl text-muted hover:bg-accent-soft hover:text-fg">
              <GitHubIcon />
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-xl text-muted hover:bg-accent-soft hover:text-fg">
              <LinkedInIcon />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="grid size-10 place-items-center rounded-xl text-muted hover:bg-accent-soft hover:text-fg">
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        {/* currently building */}
        <a
          href="https://pilliongo.in"
          target="_blank"
          rel="noreferrer"
          className="rise group mt-10 flex items-center gap-4 rounded-2xl border border-line bg-card p-4 hover:border-accent/50 transition-colors"
          style={{ animationDelay: "240ms" }}
        >
          <Image src="/projects/pilliongo.png" alt="PillionGo logo" width={48} height={48} className="rounded-xl" />
          <div className="flex-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Currently building</p>
            <p className="font-medium">PillionGo — student ride-sharing, live on Play Store & web</p>
          </div>
          <ArrowUpRight className="size-5 text-muted group-hover:text-accent transition-colors" />
        </a>
      </section>

      {/* ───────── Quote ───────── */}
      <div className="py-6">
        <Quote />
      </div>

      {/* ───────── About ───────── */}
      <Section id="about" eyebrow="About" title="A bit about me">
        <div className="space-y-4 leading-relaxed text-muted">
          {site.about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Section>

      {/* ───────── Services ───────── */}
      <Section id="services" eyebrow="Freelance" title="What I can build for you">
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <div key={s.title} className="rounded-2xl border border-line bg-card p-5">
                <div className="mb-3 grid size-9 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="size-4.5" />
                </div>
                <h3 className="font-medium">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ───────── Projects ───────── */}
      <Section id="projects" eyebrow="Selected work" title="Projects">
        <div className="space-y-4">
          {projects.map((p) => (
            <article key={p.title} className="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <div className="flex items-start gap-4">
                {p.image ? (
                  <Image src={p.image} alt="" width={52} height={52} className="rounded-xl" />
                ) : (
                  <div className="grid size-[52px] shrink-0 place-items-center rounded-xl bg-accent-soft font-serif text-2xl text-accent">
                    {p.title[0]}
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-lg font-medium">{p.title}</h3>
                    <span className="font-mono text-xs text-muted">{p.when}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent hover:opacity-80"
                    >
                      {l.label} <ArrowUpRight className="size-3" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ───────── Journey ───────── */}
      <Section id="work" eyebrow="Journey" title="Where I've been">
        <ol className="relative ml-1.5 border-l border-line">
          {journey.map((j) => (
            <li key={j.title} className="relative pb-8 pl-6 last:pb-0">
              <span
                className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-bg ${
                  j.current ? "bg-emerald-500" : "bg-muted"
                }`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="font-medium">
                  {j.title}
                  {j.current && (
                    <span className="ml-2 rounded-md bg-emerald-500/15 px-1.5 py-0.5 align-middle font-mono text-[10px] text-emerald-500">
                      NOW
                    </span>
                  )}
                </h3>
                <span className="font-mono text-xs text-muted">{j.when}</span>
              </div>
              <p className="text-sm text-muted">{j.place}</p>
              <p className="mt-1.5 text-sm leading-relaxed">{j.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ───────── Skills ───────── */}
      <Section id="skills" eyebrow="Toolbox" title="Skills & certifications">
        <div className="space-y-4">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="flex flex-col gap-2 sm:flex-row sm:gap-6">
              <p className="w-32 shrink-0 pt-1 text-sm text-muted">{group}</p>
              <div className="flex flex-wrap gap-1.5">
                {list.map((s) => (
                  <span key={s} className="rounded-lg border border-line bg-card px-2.5 py-1 text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.title} className="flex items-start gap-3 rounded-xl border border-line p-3">
              <Award className="mt-0.5 size-4 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium leading-snug">{c.title}</p>
                <p className="text-xs text-muted">
                  {c.by} · {c.when}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* ───────── GitHub ───────── */}
      <Section
        eyebrow="Open source"
        title="GitHub activity"
        action={
          <a href={site.socials.github} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-accent">
            @{site.socials.githubUser} ↗
          </a>
        }
      >
        <GitHubActivity />
      </Section>

      {/* ───────── Blog ───────── */}
      {posts.length > 0 && (
        <Section
          id="blog"
          eyebrow="Writing"
          title="Latest from the blog"
          action={
            <Link href="/blog" className="text-sm text-muted hover:text-accent">
              All posts →
            </Link>
          }
        >
          <PostList posts={posts} />
        </Section>
      )}

      {/* ───────── Contact ───────── */}
      <section id="contact" className="scroll-mt-20 py-12">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
          <p className="relative font-mono text-xs uppercase tracking-[0.18em] text-accent">Let&apos;s work together</p>
          <h2 className="relative mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
            Have a project <span className="italic">or a role</span> in mind?
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-muted">
            I&apos;m taking freelance projects and I&apos;m open to internships and full-time roles.
            Tell me what you&apos;re building — I usually reply within a day.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${site.email}?subject=Let's%20work%20together`}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-fg px-4 text-sm font-medium text-bg hover:opacity-90"
            >
              <Mail className="size-4" /> Email me
            </a>
            <CopyEmail />
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm hover:bg-accent-soft"
            >
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
