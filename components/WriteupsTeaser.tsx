import Link from "next/link";
import MotionReveal from "./MotionReveal";
import Section from "./Section";
import { getAllWriteups } from "@/lib/writeups";

export default function WriteupsTeaser() {
  const writeups = getAllWriteups().slice(0, 3);

  return (
    <Section id="writeups" num="06" label="writeups" title="Notes from the lab">
      <MotionReveal>
        <p className="max-w-2xl leading-relaxed text-muted">
          Hands-on security writeups — room walkthroughs, exploit breakdowns, and
          the fixes that should have been there. Every offensive finding mapped
          back to a defense.
        </p>
      </MotionReveal>

      <div className="mt-6 divide-y divide-line border-y border-line">
        {writeups.map((w, i) => (
          <MotionReveal key={w.slug} delay={i * 80}>
            <Link
              href={`/writeups/${w.slug}`}
              className="group flex flex-col gap-1 py-4 transition-colors hover:bg-panel/50 sm:flex-row sm:items-center sm:gap-4"
            >
              <span className="font-mono text-xs text-signal" aria-hidden>
                →
              </span>
              <span className="w-24 shrink-0 font-mono text-xs text-faint">
                {w.date || "—"}
              </span>
              <span className="flex-1 font-medium text-text transition-colors group-hover:text-signal">
                {w.title}
              </span>
              {w.platform && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {w.platform}
                </span>
              )}
            </Link>
          </MotionReveal>
        ))}
      </div>

      <MotionReveal>
        <Link
          href="/writeups"
          className="mt-6 inline-block font-mono text-sm text-signal underline underline-offset-4 decoration-signal/40 hover:decoration-signal"
        >
          All writeups →
        </Link>
      </MotionReveal>
    </Section>
  );
}
