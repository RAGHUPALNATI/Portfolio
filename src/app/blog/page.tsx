import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import PostList from "@/components/post-list";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building Android apps, Spring Boot backends and shipping to the Play Store.",
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <div className="pt-16 sm:pt-20">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Writing</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">Blog</h1>
      <p className="mt-4 max-w-lg text-muted">
        What I learn while building — Android, Flutter, Spring Boot, and getting apps into people&apos;s hands.
      </p>
      <div className="mt-10">
        {posts.length ? <PostList posts={posts} /> : <p className="text-muted">No posts yet.</p>}
      </div>
    </div>
  );
}
