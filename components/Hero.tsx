import Link from "next/link";
import { site, heroThesis } from "@/content/data";
import TypeLine from "./TypeLine";

export default function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="scanline" />
      </div>
      <div className="relative mx-auto max-w-content px-5 pb-24 pt-16 sm:pt-24">
        <p className="eyebrow animate-fade-up opacity-0" style={{ animationDelay: "80ms" }}>
          // {site.role}
        </p>

        <h1
          className="mt-5 font-sans text-[clamp(3.25rem,10vw,6.5rem)] font-extrabold leading-[0.95] tracking-tight text-text animate-fade-up opacity-0"
          style={{ animationDelay: "160ms" }}
        >
          {first}
          <br />
          {rest.join(" ")}
          <span className="text-signal">_</span>
        </h1>

        <div
          className="mt-8 max-w-2xl rounded-md border border-line bg-panel px-4 py-3 text-sm sm:text-base animate-fade-up opacity-0"
          style={{ animationDelay: "300ms" }}
        >
          <TypeLine text="whoami → breaks things, then fixes the pipeline" />
        </div>

        <p
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted animate-fade-up opacity-0"
          style={{ animationDelay: "420ms" }}
        >
          {heroThesis} <span className="text-text">{site.tagline}</span>
        </p>

        <div
          className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up opacity-0"
          style={{ animationDelay: "520ms" }}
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
