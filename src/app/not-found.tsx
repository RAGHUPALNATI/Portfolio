import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <p className="text-xs text-muted">404</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-4 text-muted">This page took a different ride.</p>
      <Link href="/" className="mt-8 inline-block rounded-xl bg-fg px-4 py-2 text-sm text-bg">
        Back home
      </Link>
    </div>
  );
}
