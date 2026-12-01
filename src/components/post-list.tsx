import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Post } from "@/lib/blog";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-1.5 py-5 sm:flex-row sm:items-baseline sm:gap-6">
            <time className="w-28 shrink-0 font-mono text-xs text-muted">{formatDate(p.date)}</time>
            <div className="flex-1">
              <h3 className="flex items-center gap-1 font-medium group-hover:text-accent transition-colors">
                {p.title}
                <ArrowUpRight className="size-4 opacity-0 -translate-x-1 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </h3>
              <p className="mt-1 text-sm text-muted">{p.summary}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] text-accent">
                    #{t}
                  </span>
                ))}
                <span className="px-1 py-0.5 font-mono text-[11px] text-muted">{p.readingTime} min read</span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
