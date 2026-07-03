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

        <div className="mt-6 flex items-center gap-4">
          <span className="eyebrow whitespace-nowrap">// writeups</span>
          <span className="rule" />
        </div>
        <h1 className="mt-5 font-mono text-3xl font-medium tracking-tight text-text">
          Notes from the lab
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Room walkthroughs, exploit breakdowns, and the defenses that map back to
          each finding. Recon → foothold → privilege escalation → takeaways.
        </p>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {writeups.map((w) => (
            <Link
              key={w.slug}
              href={`/writeups/${w.slug}`}
              className="group block py-5 transition-colors hover:bg-panel/50"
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
              <h2 className="mt-2 text-xl font-semibold text-text group-hover:text-signal">
                {w.title}
              </h2>
              <p className="mt-1 max-w-2xl leading-relaxed text-muted">{w.summary}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
