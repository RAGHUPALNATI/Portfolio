import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-3 font-serif text-5xl">Page not found</h1>
      <p className="mt-4 text-muted">This page took a different ride.</p>
      <Link href="/" className="mt-8 inline-block rounded-xl bg-fg px-4 py-2 text-sm text-bg">
        Back home
      </Link>
    </div>
  );
}
