import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal">
        404 · not found
      </p>
      <h1 className="mt-4 font-mono text-3xl font-medium text-text">
        No route to that host.
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you were looking for isn&apos;t in the queue. It may have moved,
        or never existed.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md border border-line px-5 py-2.5 font-mono text-sm text-text transition-colors hover:border-signal hover:text-signal"
      >
        ← back home
      </Link>
    </main>
  );
}
