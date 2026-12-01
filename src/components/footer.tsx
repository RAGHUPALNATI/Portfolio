import Link from "next/link";
import { Rss } from "lucide-react";
import { cacheLife } from "next/cache";
import { site } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

export default async function Footer() {
  "use cache";
  cacheLife("days");
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.fullName}. Built with Next.js.
        </p>
        <div className="flex items-center gap-4">
          <a href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-fg">
            <GitHubIcon />
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-fg">
            <LinkedInIcon />
          </a>
          <Link href="/rss.xml" aria-label="RSS feed" className="hover:text-fg">
            <Rss className="size-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
