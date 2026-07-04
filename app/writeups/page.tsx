import Link from "next/link";
import type { Metadata } from "next";
import StatusBar from "@/components/StatusBar";
import Footer from "@/components/Footer";
import { getAllWriteups } from "@/lib/writeups";

export const metadata: Metadata = {
  title: "Writeups — Shivam Riyar",
  description: "Hands-on security writeups, room walkthroughs, and exploit breakdowns.",
};

export default function WriteupsIndex() {
  const writeups = getAllWriteups();

  return (
    <>
      <StatusBar />
      <main className="mx-auto max-w-content px-5 py-16 sm:py-20">
        <Link
          href="/"
          className="font-mono text-xs text-muted underline underline-offset-4 hover:text-signal"
        >
          ← back
        </Link>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-mono text-lg font-semibold text-signal">//</span>
          <span className="eyebrow whitespace-nowrap">writeups</span>
          <span className="rule self-center" />
        </div>
        <h1 className="mt-5 font-sans text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Notes from the lab
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Room walkthroughs, exploit breakdowns, and the defenses that map back to
          each finding. Recon → foothold → privilege escalation → takeaways.
        </p>

        <div className="mt-10 space-y-4">
          {writeups.map((w) => (
            <Link
              key={w.slug}
              href={`/writeups/${w.slug}`}
              className="group block rounded-lg border border-line border-l-2 border-l-signal bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal hover:shadow-glow"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-faint">{w.date || "—"}</span>
                {w.platform && (
                  <span className="rounded border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {w.platform}
                  </span>
                )}
                {w.difficulty && (
                  <span className="font-mono text-[11px] text-signal">
                    {w.difficulty}
                  </span>
                )}
              </div>
              <h2 className="mt-2 text-xl font-bold text-text transition-colors group-hover:text-signal">
                {w.title}
              </h2>
              <p className="mt-1 max-w-2xl leading-relaxed text-muted">{w.summary}</p>
              {w.tags?.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {w.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      #{t}
                    </li>
                  ))}
                </ul>
              )}
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
