import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { formatDate, type Post } from "@/lib/blog";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="space-y-6">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`} className="group flex items-center gap-6">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold group-hover:underline underline-offset-4">{p.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{p.summary}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <Calendar className="size-3" /> {formatDate(p.date)}
                </span>
                <span>{p.readingTime} min read</span>
                {p.tags.map((t) => (
                  <span key={t}>#{t}</span>
                ))}
              </div>
            </div>
            <span className="hidden shrink-0 items-center gap-1 text-sm text-muted group-hover:text-fg sm:flex">
              Read more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
