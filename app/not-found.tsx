import Link from "next/link";
import TypeLine from "@/components/TypeLine";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5">
      <div className="w-full max-w-md rounded-lg border border-line bg-panel p-6 font-mono text-sm">
        <p className="text-faint">$ cat /requested/page</p>
        <p className="mt-2 text-crit">
          cat: /requested/page: No such file or directory
        </p>
        <p className="mt-4">
          <TypeLine text="echo 404 — no route to that host" startDelay={600} />
        </p>
      </div>
      <h1 className="mt-8 text-center font-sans text-3xl font-extrabold text-text">
        Nothing lives here.
      </h1>
      <p className="mt-3 max-w-md text-center text-muted">
        The page you were looking for isn&apos;t in the queue. It may have
        moved, or never existed.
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
