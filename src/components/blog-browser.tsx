"use client";

import { useState } from "react";
import type { Post } from "@/lib/blog";
import PostList from "./post-list";

const emojiFor: Record<string, string> = { All: "✨", Life: "🌱", Startup: "🚀", Tech: "💻", Freelance: "🤝" };

// Category filter chips above the post grid.
export default function BlogBrowser({ posts }: { posts: Post[] }) {
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => {
          const count = c === "All" ? posts.length : posts.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors ${
                cat === c ? "border-fg bg-fg text-bg" : "border-line bg-card text-muted hover:text-fg"
              }`}
            >
              <span>{emojiFor[c] ?? "📝"}</span> {c}
              <span className="text-xs opacity-60">{count}</span>
            </button>
          );
        })}
      </div>
      <PostList posts={shown} />
    </>
  );
}
