import Link from "next/link";
import MotionReveal from "./MotionReveal";
import Section from "./Section";
import StatTile from "./StatTile";
import {
  about,
  experience,
  work,
  skills,
  stats,
  homelab,
  site,
} from "@/content/data";

export function About() {
  return (
    <Section id="about" num="01" label="about">
      <div className="grid gap-6 sm:grid-cols-[1.4fr_1fr]">
        <MotionReveal>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {about.map((p, i) => (
              <p key={i} className={i === 0 ? "text-text" : ""}>
                {p}
              </p>
            ))}
          </div>
        </MotionReveal>
        <MotionReveal delay={120}>
          <dl className="rounded-lg border border-line bg-panel p-5 font-mono text-sm">
            <div className="flex justify-between border-b border-line py-2">
              <dt className="text-faint">role</dt>
              <dd className="text-text">{site.role}</dd>
            </div>
            <div className="flex justify-between border-b border-line py-2">
              <dt className="text-faint">based</dt>
              <dd className="text-text">{site.location}</dd>
            </div>
            <div className="flex justify-between border-b border-line py-2">
              <dt className="text-faint">degree</dt>
              <dd className="text-text">M.Sc. Computer Science</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-faint">focus</dt>
              <dd className="text-signal">vuln management</dd>
            </div>
          </dl>
        </MotionReveal>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" num="03" label="experience" title="Where I've worked">
      <div className="space-y-4">
        {experience.map((job, i) => (
          <MotionReveal key={job.org} delay={i * 100}>
            <article className="rounded-lg border border-line border-l-2 border-l-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-faint">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-text">
                  {job.role}{" "}
                  <span className="text-muted">· {job.org}</span>
                </h3>
                <span className="font-mono text-xs text-faint">{job.period}</span>
              </div>
              {job.internal && (
                <span className="mt-2 inline-block rounded border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                  internal work · described at architecture level
                </span>
              )}
              <ul className="mt-4 space-y-2.5">
                {job.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" num="02" label="selected work" title="Things I've built & researched">
      <div className="space-y-4">
        {work.map((item, i) => (
          <MotionReveal key={item.title} delay={i * 80}>
            <article className="group rounded-lg border border-line border-l-2 border-l-signal bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal hover:shadow-glow">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-signal">
                  {item.kind}
                </span>
                <span className="font-mono text-xs text-faint">{item.year}</span>
              </div>
              <h3 className="mt-3 text-xl font-bold leading-snug text-text sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted">{item.summary}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {item.stack && (
                  <ul className="flex flex-wrap gap-1.5">
                    {item.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
                {item.internal ? (
                  <span className="font-mono text-xs text-faint">
                    internal — architecture level only
                  </span>
                ) : item.href ? (
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-signal underline underline-offset-4 decoration-signal/40 hover:decoration-signal"
                  >
                    {item.hrefLabel ?? "View"}{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                ) : (
                  <span className="font-mono text-xs text-faint">
                    {item.hrefLabel ? `${item.hrefLabel} — link coming` : "link coming"}
                  </span>
                )}
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}

export function Toolkit() {
  // literal class strings so Tailwind sees them; index = stats.length (0–3)
  const toolkitSpan =
    ["sm:col-span-4", "sm:col-span-3", "sm:col-span-2", "sm:col-span-1"][
      stats.length
    ] ?? "sm:col-span-4";

  return (
    <Section id="toolkit" num="04" label="numbers + toolkit">
      <div className="grid gap-4 sm:grid-cols-4">
        {stats.slice(0, 3).map((s, i) => (
          <MotionReveal key={s.label} delay={i * 80}>
            <StatTile {...s} />
          </MotionReveal>
        ))}
        <MotionReveal delay={stats.length * 80} className={toolkitSpan}>
          <div className="h-full rounded-lg border border-line bg-panel p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-signal">
                    {s.group}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </Section>
  );
}

export function Homelab() {
  return (
    <Section id="homelab" num="05" label="homelab" title="What I run at home">
      <MotionReveal>
        <p className="max-w-2xl leading-relaxed text-muted">{homelab.blurb}</p>
      </MotionReveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {homelab.services.map((svc, i) => (
          <MotionReveal key={svc.host} delay={i * 80}>
            <a
              href={`https://${svc.host}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-line bg-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-signal hover:shadow-glow"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
                <span className="pulse-dot" aria-hidden />
                {svc.name}
              </div>
              <div className="mt-2 font-mono text-sm text-text">{svc.host}</div>
              <div className="mt-1 text-sm text-muted">{svc.note}</div>
            </a>
          </MotionReveal>
        ))}
      </div>
      <MotionReveal>
        <p className="mt-5 font-mono text-xs text-faint">
          single docker compose · served via cloudflare tunnel
        </p>
      </MotionReveal>
    </Section>
  );
}

export function Contact() {
  const links = site.socials.filter((s) => s.href);
  return (
    <Section id="contact" num="07" label="contact" title="Let's talk">
      <MotionReveal>
        <p className="max-w-2xl leading-relaxed text-muted">
          Open to product security and security engineering roles, and always up
          for a good conversation about breaking or defending things.
        </p>
      </MotionReveal>
      <MotionReveal delay={100}>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-md bg-signal px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {site.email}
          </a>
          {links.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-line px-5 py-2.5 font-mono text-sm text-text transition-colors hover:border-signal hover:text-signal"
            >
              {s.label} →
            </a>
          ))}
        </div>
      </MotionReveal>
    </Section>
  );
}
