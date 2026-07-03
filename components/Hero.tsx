import Link from "next/link";
import { site, heroThesis } from "@/content/data";

export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div className="relative mx-auto max-w-content px-5 pb-20 pt-20 sm:pt-28">
        <p className="eyebrow animate-fade-up opacity-0" style={{ animationDelay: "80ms" }}>
          // {site.role}
        </p>

        <h1
          className="mt-6 max-w-4xl font-mono text-3xl font-medium leading-[1.15] tracking-tight text-text animate-fade-up opacity-0 sm:text-5xl sm:leading-[1.12]"
          style={{ animationDelay: "160ms" }}
        >
          {heroThesis}
          <span className="ml-1 inline-block h-[0.9em] w-[0.5ch] translate-y-[0.08em] bg-signal align-middle animate-blink" aria-hidden />
        </h1>

        <p
          className="mt-7 max-w-2xl text-lg leading-relaxed text-muted animate-fade-up opacity-0"
          style={{ animationDelay: "260ms" }}
        >
          I&apos;m {site.name.split(" ")[0]} — a product security engineer working
          where offensive testing meets the tooling that makes findings get fixed.{" "}
          <span className="text-text">{site.tagline}</span>
        </p>

        <div
          className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up opacity-0"
          style={{ animationDelay: "360ms" }}
        >
          <Link
            href="#work"
            className="rounded-md bg-signal px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            See the work
          </Link>
          <Link
            href="#contact"
            className="rounded-md border border-line px-5 py-2.5 font-mono text-sm text-text transition-colors hover:border-signal hover:text-signal"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </header>
  );
}
