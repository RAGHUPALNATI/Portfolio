import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Globe, Mail, MapPin, Rocket, Server, Smartphone, Award } from "lucide-react";
import { site, services, projects, skills, certifications } from "@/config/site";
import { getPosts } from "@/lib/blog";
import Section from "@/components/section";
import Quote from "@/components/quote";
import PostList from "@/components/post-list";
import GitHubActivity from "@/components/github-activity";
import CopyEmail, { CopyEmailIcon } from "@/components/copy-email";
import Experience from "@/components/experience";
import { Avatar } from "@/components/pixel";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

const serviceIcons = { smartphone: Smartphone, server: Server, globe: Globe, rocket: Rocket };
const social = "grid size-8 place-items-center rounded-md text-muted hover:bg-accent-soft hover:text-fg transition-colors";

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="pt-12 pb-6 sm:pt-16">
        <div className="rise flex items-center gap-4 sm:gap-5">
          <Avatar className="size-20 shrink-0 sm:size-24" />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{site.fullName}</h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-muted sm:text-base">
              <span>Founder</span>·<span>{site.role}</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
              {site.email} <CopyEmailIcon />
            </p>
          </div>
        </div>

        <p className="rise mt-6 leading-relaxed text-muted" style={{ animationDelay: "60ms" }}>
          {site.tagline}
        </p>

        <div className="rise mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm" style={{ animationDelay: "100ms" }}>
          {site.availability.open && (
            <a href="#contact" className="inline-flex items-center gap-2 text-muted hover:text-fg">
              <span className="relative flex size-2">
                <span className="ping-slow absolute inline-flex size-full rounded-full bg-emerald-500" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {site.availability.label}
            </a>
          )}
          <span className="inline-flex items-center gap-1.5 text-muted">
            <MapPin className="size-3.5" /> {site.location}
          </span>
        </div>

        <div className="rise mt-5 flex flex-wrap items-center gap-2" style={{ animationDelay: "140ms" }}>
          <a href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={social}>
            <GitHubIcon />
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={social}>
            <LinkedInIcon />
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email" className={social}>
            <Mail className="size-4" />
          </a>
          <span className="mx-1 h-5 w-px bg-line" />
          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-fg px-3.5 text-sm font-medium text-bg hover:opacity-90 transition-opacity"
          >
            Hire me <ArrowRight className="size-4" />
          </a>
          <a
            href={site.resume}
            target="_blank"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-card px-3.5 text-sm hover:bg-accent-soft transition-colors"
          >
            <Download className="size-4" /> Resume
          </a>
        </div>
      </section>

      {/* ───────── Experience ───────── */}
      <Section id="work" eyebrow="Featured" title="Experience">
        <Experience />
      </Section>

      {/* ───────── Projects ───────── */}
      <Section id="projects" eyebrow="Featured" title="Projects">
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="flex flex-col rounded-xl border border-line bg-card p-4 transition-colors hover:border-muted/50">
              <div className="flex items-center gap-3">
                {p.image ? (
                  <Image src={p.image} alt="" width={36} height={36} className="rounded-lg" />
                ) : (
                  <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft font-bold text-accent">
                    {p.title[0]}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="truncate font-semibold leading-tight">{p.title}</h3>
                  <p className="text-xs text-muted">{p.when}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px]">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-4">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-sm font-medium hover:underline underline-offset-4"
                  >
                    {l.label} <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ───────── About ───────── */}
      <Section id="about" eyebrow="About" title="Me">
        <div className="flex flex-col gap-5 sm:flex-row">
          <Avatar className="size-36 shrink-0 sm:size-40" />
          <div>
            <h3 className="font-semibold">{site.fullName}</h3>
            <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted">
              {site.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ───────── Quote ───────── */}
      <div className="py-6">
        <Quote />
      </div>

      {/* ───────── Services ───────── */}
      <Section id="services" eyebrow="Freelance" title="What I can build for you">
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <div key={s.title} className="rounded-xl border border-line bg-card p-4">
                <div className="flex items-center gap-2">
                  <Icon className="size-4 text-muted" />
                  <h3 className="font-semibold">{s.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ───────── Skills ───────── */}
      <Section id="skills" eyebrow="Toolbox" title="Skills & certifications">
        <div className="space-y-3">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
              <p className="w-28 shrink-0 pt-1 text-sm text-muted">{group}</p>
              <div className="flex flex-wrap gap-1.5">
                {list.map((s) => (
                  <span key={s} className="rounded-md border border-line bg-card px-2 py-0.5 text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.title} className="flex items-start gap-3 rounded-lg border border-line p-3">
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
      </Section>

      {/* ───────── GitHub ───────── */}
      <Section
        title="GitHub Activity"
        eyebrow={`@${site.socials.githubUser}'s coding over the past year`}
        action={
          <a href={site.socials.github} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-fg">
            View profile ↗
          </a>
        }
      >
        <GitHubActivity />
      </Section>

      {/* ───────── Blog ───────── */}
      {posts.length > 0 && (
        <Section id="blog" eyebrow="Featured" title="Blog">
          <PostList posts={posts} />
          <div className="mt-8 text-center">
            <Link href="/blog" className="inline-flex h-8 items-center rounded-lg border border-line bg-card px-3 text-sm hover:bg-accent-soft">
              Show all blogs
            </Link>
          </div>
        </Section>
      )}

      {/* ───────── Contact ───────── */}
      <section id="contact" className="scroll-mt-20 py-10">
        <div className="rounded-2xl border border-dashed border-line bg-card px-6 py-10 text-center">
          <p className="text-xs text-muted">Let&apos;s work together</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">Have a project or a role in mind?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            I&apos;m taking freelance projects and I&apos;m open to internships and full-time roles. Tell me what
            you&apos;re building — I usually reply within a day.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <a
              href={`mailto:${site.email}?subject=Let's%20work%20together`}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-fg px-3.5 text-sm font-medium text-bg hover:opacity-90"
            >
              <Mail className="size-4" /> Email me
            </a>
            <CopyEmail />
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-line px-3.5 text-sm hover:bg-accent-soft"
            >
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
