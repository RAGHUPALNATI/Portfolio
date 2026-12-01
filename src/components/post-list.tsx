import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { Post } from "@/lib/blog";
import { formatDate } from "@/lib/date";

// cover colours: [gradient start, gradient end] — picked by `color:` in a post's front-matter
const covers: Record<string, [string, string]> = {
  amber: ["#fbbf24", "#f97316"],
  orange: ["#fb923c", "#ef4444"],
  rose: ["#fb7185", "#a855f7"],
  violet: ["#a78bfa", "#6366f1"],
  sky: ["#38bdf8", "#6366f1"],
  teal: ["#2dd4bf", "#0ea5e9"],
  emerald: ["#34d399", "#14b8a6"],
};

export function PostCover({ post, big = false }: { post: Post; big?: boolean }) {
  const [a, b] = covers[post.color] ?? covers.violet;
  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${big ? "aspect-[2.4/1] rounded-2xl" : "aspect-[2.8/1] sm:aspect-[1.9/1]"}`}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      {/* pixel grid texture */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <span
        className={`relative drop-shadow-[0_6px_12px_rgba(0,0,0,.25)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${big ? "text-7xl" : "text-5xl"}`}
      >
        {post.emoji}
      </span>
      <span className="absolute left-3 top-3 rounded-full bg-black/25 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
        {post.category}
      </span>
    </div>
  );
}

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link
            href={`/blog/${p.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition-all hover:-translate-y-0.5 hover:border-muted/50 hover:shadow-lg hover:shadow-black/5"
          >
            <PostCover post={p} />
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-semibold leading-snug group-hover:underline underline-offset-4">{p.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{p.summary}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px]">
                    #{t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3" /> {formatDate(p.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" /> {p.readingTime} min
                  </span>
                </span>
                <span className="flex items-center gap-1 group-hover:text-fg">
                  Read <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
