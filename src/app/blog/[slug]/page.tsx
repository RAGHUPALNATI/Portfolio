import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { site } from "@/config/site";
import PostList, { PostCover } from "@/components/post-list";

// every post is prerendered at build time, so a blocking route is fine here
export const instant = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPost(slug);
  if (!data) return {};
  return {
    title: data.post.title,
    description: data.post.summary,
    openGraph: { title: data.post.title, description: data.post.summary, type: "article" },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const data = await getPost(slug);
  if (!data) notFound();
  const { post, html } = data;
  const more = getPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <article className="pt-12 sm:pt-16">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> All posts
      </Link>
      <div className="mt-6">
        <PostCover post={post} big />
      </div>
      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <time>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{post.readingTime} min read</span>
          {post.tags.map((t) => (
            <span key={t} className="rounded-md bg-accent-soft px-1.5 py-0.5 text-accent">#{t}</span>
          ))}
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-lg text-muted">{post.summary}</p>
      </header>
      <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: html }} />
      <footer className="mt-14 rounded-2xl border border-line bg-card p-6">
        <p className="font-medium">Thanks for reading!</p>
        <p className="mt-1 text-sm text-muted">
          Building something and need an Android app or a backend?{" "}
          <Link href="/#contact" className="text-accent underline underline-offset-4">Let&apos;s talk</Link>, or
          find me on{" "}
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
            LinkedIn
          </a>.
        </p>
      </footer>
      {more.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-bold tracking-tight">Keep reading</h2>
          <PostList posts={more} />
        </section>
      )}
    </article>
  );
}
