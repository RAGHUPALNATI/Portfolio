# Raghu Varma — Portfolio

Personal portfolio and blog. Built with Next.js 16, Tailwind CSS 4 and TypeScript.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

| What | Where |
| --- | --- |
| Name, tagline, about, links, "available" badge | `src/config/site.ts` → `site` |
| Freelance services | `src/config/site.ts` → `services` |
| Projects | `src/config/site.ts` → `projects` |
| Journey timeline | `src/config/site.ts` → `journey` |
| Skills & certifications | `src/config/site.ts` → `skills`, `certifications` |
| Rotating quotes | `src/config/site.ts` → `quotes` |
| Resume PDF | replace `public/resume.pdf` |
| Project images | `public/projects/` |

To turn off the "Available for work" badge, set `availability.open` to `false`.

## Writing a blog post

Add a Markdown file to `content/blog/`. The file name becomes the URL (`my-post.md` → `/blog/my-post`):

```md
---
title: "My new post"
summary: "One line that shows in the list."
date: 2026-12-01
tags: [flutter, android]
draft: false
---

Write here using normal Markdown, including code blocks.
```

Set `draft: true` to hide a post. New posts also show up automatically in the RSS feed (`/rss.xml`) and the sitemap.

## Deploying to Vercel

1. Create an empty repo on GitHub (for example `portfolio`) and push this folder to it.
2. Go to https://vercel.com/new, sign in with GitHub and import the repo. Leave all settings at their defaults and click **Deploy**.
3. Copy your live URL (for example `https://raghuvarma.vercel.app`) into `site.url` in `src/config/site.ts`, then commit and push. Vercel redeploys on every push.
4. Optional: add a custom domain under Project → Settings → Domains.
