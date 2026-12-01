import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import BlogBrowser from "@/components/blog-browser";

export const metadata: Metadata = {
  title: "Blog",
  description: "Stories, lessons and code from building PillionGo, freelancing and life as a developer.",
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <div className="pt-16 sm:pt-20">
      <p className="text-xs text-muted">Writing</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">Blog ✍️</h1>
      <p className="mt-4 max-w-lg text-muted">
        Stories from building a startup, lessons I learned the hard way, some code, and some normal-life stuff. Pick
        whatever you like.
      </p>
      <div className="mt-8">
        {posts.length ? <BlogBrowser posts={posts} /> : <p className="text-muted">No posts yet.</p>}
      </div>
    </div>
  );
}
