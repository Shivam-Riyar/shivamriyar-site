# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the whole portfolio (home, writeups index, article, 404) into the approved Ops-Editorial Hybrid layout with a Phosphor⇄Forest dual-theme system and a rich-but-tasteful motion system.

**Architecture:** All colors become CSS variables on `:root[data-theme=…]`; Tailwind color utilities point at the variables so every existing class name keeps working in both themes. Motion splits two ways: CSS owns ambient/infinite loops (typing cursor, radar pulse, scanline), Framer Motion owns scroll choreography and count-ups in small leaf client components. Pages stay server-rendered and fully static.

**Tech Stack:** Next.js 16 (App Router) · React 18 · Tailwind CSS 3.4 · framer-motion (only new dep) · IBM Plex Sans/Mono (unchanged)

**Spec:** `docs/superpowers/specs/2026-07-04-portfolio-redesign-design.md` — read it before starting.

## Global Constraints

- Dual theme tokens exactly as specced: dark ink `#070D0A`, panel `#0D1712`, panel-2 `#12201A`, line `#1E3327`, text `#E4F5EA`, muted `#7FA38C`, faint `#527A61`, signal `#4ADE80`, crit `#F0565C`, high `#F4A340`, med `#E3C74A`, low `#4ADE80` · light ink `#F4F8F4`, panel `#FFFFFF`, panel-2 `#EDF4ED`, line `#DCE8DC`, text `#14211A`, muted `#5B6E60`, faint `#7C8F81`, signal `#15803D`, crit `#DC2626`, high `#C2410C`, med `#CA8A04`, low `#15803D`.
- `framer-motion` is the ONLY new dependency. No other packages.
- Every animation must respect `prefers-reduced-motion` (the global kill-switch in `globals.css` already zeroes durations; new JS-driven effects must ALSO check, since they animate via state, not CSS).
- No fake data anywhere: no fake uptime numbers, no fake health checks. Homelab pulse dots are decorative styling, never labeled "live status".
- Content edits limited to adding the `stats` export in `content/data.ts`. Do not rewrite copy. Do not touch `lib/writeups.ts` logic or MDX pipeline.
- Never touch git identity config or the remote (`github-shivam-riyar` SSH alias). Do not bypass git hooks.
- SecDashboard remains described at architecture level only — never add code details, screenshots, or internal data.
- No test framework. Verification per task = `npm run build` + `npx tsc --noEmit` + visual check in `npm run dev`. Site must remain fully static (no new APIs, no server state).
- Commit after every task with a conventional-commits message ending in the `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>` trailer.

## File Structure

| File | Fate | Responsibility |
|---|---|---|
| `app/globals.css` | modify | token variables (both themes), theme-morph transition, grid/scanline/pulse keyframes, prose de-hardcoding |
| `tailwind.config.ts` | modify | var-based colors, glow shadow, new keyframes |
| `app/layout.tsx` | modify | no-flash theme script, `viewport.themeColor`, `suppressHydrationWarning` |
| `components/ThemeToggle.tsx` | create | client; toggles `data-theme`, persists localStorage, triggers morph |
| `components/StatusBar.tsx` | modify | radar-pulse dot, theme toggle slot, optional reading-progress slot |
| `components/ReadingProgress.tsx` | create | client; scroll-progress hairline (absolute, inside StatusBar) |
| `components/MotionReveal.tsx` | create | client; blur-rise `whileInView` reveal (replaces `Reveal`) |
| `components/Reveal.tsx` | delete | superseded by MotionReveal |
| `components/TypeLine.tsx` | create | client; terminal typing effect + blinking cursor |
| `components/StatTile.tsx` | create | client; count-up stat tile |
| `components/Section.tsx` | modify | numbered section header (num + label + rule) |
| `components/Hero.tsx` | modify | oversized name, TypeLine terminal box, grid + scanline bg |
| `components/Sections.tsx` | modify | work/experience feature rows, Toolkit bento (replaces Skills), homelab board, contact |
| `components/WriteupsTeaser.tsx` | modify | numbered section + restyled rows |
| `components/Footer.tsx` | no logic change | verify severity legend adapts via tokens |
| `app/page.tsx` | modify | section order: About→Work→Experience→Toolkit→Homelab→Writeups→Contact |
| `app/writeups/page.tsx` | modify | feature-row list with tags |
| `app/writeups/[slug]/page.tsx` | modify | reading progress via StatusBar prop |
| `app/not-found.tsx` | modify | terminal-styled 404 |
| `content/data.ts` | modify | add `Stat` type + empty `stats` export |

---

### Task 1: Theme token foundation

Convert every color to a CSS variable with dark + light values. After this task the site looks like the new dark (Phosphor) palette and a light palette exists but has no toggle yet.

**Files:**
- Modify: `app/globals.css`
- Modify: `tailwind.config.ts`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: Tailwind utilities (`bg-ink`, `text-signal`, `border-line`, `bg-panel/50`, …) that resolve through `rgb(var(--…) / <alpha-value>)` in both themes; `data-theme` attribute contract on `<html>` (`"dark"` | `"light"`); `shadow-glow` utility. Every later task depends on these.

- [ ] **Step 1: Replace the color block in `tailwind.config.ts`**

Replace the whole `colors` object and add `boxShadow`:

```ts
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        "panel-2": "rgb(var(--panel-2) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        faint: "rgb(var(--faint) / <alpha-value>)",
        signal: "rgb(var(--signal) / <alpha-value>)",
        crit: "rgb(var(--crit) / <alpha-value>)",
        high: "rgb(var(--high) / <alpha-value>)",
        med: "rgb(var(--med) / <alpha-value>)",
        low: "rgb(var(--low) / <alpha-value>)",
      },
      boxShadow: {
        glow: "0 8px 30px rgb(var(--signal) / 0.15)",
      },
```

Note: the old `signal-dim` token is dropped. Verify it is unused first: `grep -rn "signal-dim" app components content` must return only `tailwind.config.ts`. If a usage exists, replace it with `signal/70`.

- [ ] **Step 2: Define the variables in `app/globals.css`**

Replace the current `:root { color-scheme: dark; }` block inside `@layer base` with:

```css
  :root,
  :root[data-theme="dark"] {
    color-scheme: dark;
    --ink: 7 13 10;
    --panel: 13 23 18;
    --panel-2: 18 32 26;
    --line: 30 51 39;
    --text: 228 245 234;
    --muted: 127 163 140;
    --faint: 82 122 97;
    --signal: 74 222 128;
    --crit: 240 86 92;
    --high: 244 163 64;
    --med: 227 199 74;
    --low: 74 222 128;
  }

  :root[data-theme="light"] {
    color-scheme: light;
    --ink: 244 248 244;
    --panel: 255 255 255;
    --panel-2: 237 244 237;
    --line: 220 232 220;
    --text: 20 33 26;
    --muted: 91 110 96;
    --faint: 124 143 129;
    --signal: 21 128 61;
    --crit: 220 38 38;
    --high: 194 65 12;
    --med: 202 138 4;
    --low: 21 128 61;
  }
```

- [ ] **Step 3: De-hardcode the remaining hexes in `globals.css`**

Replace `::selection`, `:focus-visible`, and `.grid-bg` with:

```css
  ::selection {
    background: rgb(var(--signal));
    color: rgb(var(--ink));
  }

  :focus-visible {
    outline: 2px solid rgb(var(--signal));
    outline-offset: 3px;
    border-radius: 2px;
  }
```

```css
  .grid-bg {
    background-image:
      linear-gradient(to right, rgb(var(--signal) / 0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgb(var(--signal) / 0.06) 1px, transparent 1px);
    background-size: 44px 44px;
    mask-image: radial-gradient(ellipse 85% 65% at 50% 0%, black 35%, transparent 100%);
  }
```

(The `.prose-writeup` rules are pure Tailwind `@apply` — they adapt automatically once tokens are vars. No change needed there.)

- [ ] **Step 4: No-flash script + themeColor in `app/layout.tsx`**

Add a `viewport` export and the pre-paint script; set the default attribute and `suppressHydrationWarning` on `<html>`:

```tsx
import type { Metadata, Viewport } from "next";
```

```tsx
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070D0A" },
    { media: "(prefers-color-scheme: light)", color: "#F4F8F4" },
  ],
};
```

```tsx
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="bg-ink text-text antialiased">{children}</body>
    </html>
```

- [ ] **Step 5: Verify build and both palettes**

Run: `npx tsc --noEmit && npm run build`
Expected: clean build.
Run `npm run dev`, open the site: dark Phosphor palette everywhere (green accent, no amber leftovers except severity high/med dots). In DevTools set `document.documentElement.dataset.theme="light"`: full light Forest palette, text readable everywhere.

- [ ] **Step 6: Commit**

```bash
git add tailwind.config.ts app/globals.css app/layout.tsx
git commit -m "feat: dual-theme token system (phosphor/forest) via CSS variables"
```

---

### Task 2: Theme toggle + smooth morph + status bar radar dot

**Files:**
- Create: `components/ThemeToggle.tsx`
- Modify: `components/StatusBar.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `data-theme` contract from Task 1.
- Produces: `ThemeToggle` (client, no props); `StatusBar` gains optional prop `progress?: boolean` default `false` (consumed by Task 10 — implement the prop in THIS task with the slot rendering `null` until Task 10 creates `ReadingProgress`; simply omit the import until then is NOT allowed — instead accept the prop and ignore it with a `{/* reading progress slot — filled in article page task */}` comment so the signature is stable); `.radar-dot` CSS class.

- [ ] **Step 1: Create `components/ThemeToggle.tsx`**

```tsx
"use client";

import { useCallback, useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light" | null>(null);

  useEffect(() => {
    setTheme(
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark"
    );
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme-transition", "");
    window.setTimeout(() => root.removeAttribute("data-theme-transition"), 350);
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode — theme just won't persist */
    }
    setTheme(next);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted transition-colors hover:border-signal hover:text-signal"
    >
      {theme === null ? "◐" : theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
```

- [ ] **Step 2: Morph + radar CSS in `globals.css`** (inside `@layer components`, plus keyframes at the end of the file outside layers)

```css
  /* theme morph — only while the toggle stamps the attribute */
  html[data-theme-transition],
  html[data-theme-transition] *,
  html[data-theme-transition] *::before,
  html[data-theme-transition] *::after {
    transition:
      background-color 0.3s ease,
      border-color 0.3s ease,
      color 0.3s ease,
      fill 0.3s ease,
      box-shadow 0.3s ease !important;
  }

  /* availability dot with radar ring */
  .radar-dot {
    @apply relative inline-block h-2 w-2 rounded-full bg-signal;
  }
  .radar-dot::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 9999px;
    border: 1px solid rgb(var(--signal));
    animation: radar 2s ease-out infinite;
  }
```

```css
@keyframes radar {
  0% {
    transform: scale(0.4);
    opacity: 0.9;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}
```

(The existing `prefers-reduced-motion` block already freezes this animation — no extra gating needed for CSS loops.)

- [ ] **Step 3: Rewrite `components/StatusBar.tsx`**

```tsx
import { site } from "@/content/data";
import ThemeToggle from "./ThemeToggle";

export default function StatusBar({ progress = false }: { progress?: boolean }) {
  return (
    <div className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center gap-3 px-5 py-2 font-mono text-[11px] sm:text-xs">
        <span className="flex items-center gap-2 text-muted">
          {site.available ? (
            <span className="radar-dot" aria-hidden />
          ) : (
            <span className="inline-block h-2 w-2 rounded-full bg-faint" aria-hidden />
          )}
          <span className="text-text">{site.domain}</span>
        </span>
        <span className="hidden text-faint sm:inline">·</span>
        <span className="hidden text-muted sm:inline">
          {site.role.toUpperCase()}
        </span>
        <span className="ml-auto flex items-center gap-3 text-muted">
          <span className="hidden md:inline">{site.location}</span>
          {site.available && (
            <span className="hidden text-faint md:inline">·</span>
          )}
          {site.available && (
            <span className="text-signal">open to opportunities</span>
          )}
          <ThemeToggle />
        </span>
      </div>
      {/* reading progress slot — filled by the article-page task */}
      {progress && null}
    </div>
  );
}
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run build`, then `npm run dev`:
- Toggle flips the whole palette with a ~300ms crossfade (not a hard snap).
- Reload after toggling to light: loads light with **no dark flash**.
- `localStorage.removeItem("theme")` + reload: follows OS preference.
- Availability dot pulses a radar ring.

- [ ] **Step 5: Commit**

```bash
git add components/ThemeToggle.tsx components/StatusBar.tsx app/globals.css
git commit -m "feat: theme toggle with smooth morph and radar status dot"
```

---

### Task 3: framer-motion + MotionReveal (replaces Reveal)

**Files:**
- Create: `components/MotionReveal.tsx`
- Delete: `components/Reveal.tsx`
- Modify: `components/Section.tsx`, `components/Sections.tsx`, `components/WriteupsTeaser.tsx` (imports only in this task)

**Interfaces:**
- Consumes: nothing new.
- Produces: `MotionReveal` client component, drop-in replacement for `Reveal`: props `{ children: React.ReactNode; delay?: number; className?: string }` — `delay` in **milliseconds** (same contract as old `Reveal`). All later tasks wrap new markup in `<MotionReveal delay={…}>`.

- [ ] **Step 1: Install framer-motion**

Run: `npm install framer-motion`
Expected: added to `dependencies`, no peer warnings for React 18.

- [ ] **Step 2: Create `components/MotionReveal.tsx`**

```tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function MotionReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: Swap imports and delete Reveal**

In `components/Section.tsx`, `components/Sections.tsx`, `components/WriteupsTeaser.tsx`: replace `import Reveal from "./Reveal";` with `import MotionReveal from "./MotionReveal";` and every `<Reveal` / `</Reveal>` with `<MotionReveal` / `</MotionReveal>`. Then:

Run: `rm components/Reveal.tsx && grep -rn "from \"./Reveal\"\|from \"@/components/Reveal\"" app components`
Expected: no matches.

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: scrolling reveals sections with a blur-to-sharp rise instead of plain fade. With DevTools emulating `prefers-reduced-motion: reduce`, content renders instantly with no motion.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json components/MotionReveal.tsx components/Section.tsx components/Sections.tsx components/WriteupsTeaser.tsx
git rm --cached components/Reveal.tsx 2>/dev/null; git add -A
git commit -m "feat: framer-motion blur-rise scroll reveals"
```

---

### Task 4: Numbered sections + homepage order

**Files:**
- Modify: `components/Section.tsx`
- Modify: `components/Sections.tsx`, `components/WriteupsTeaser.tsx` (pass `num`)
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `MotionReveal`.
- Produces: `Section` props become `{ id: string; num: string; label: string; title?: string; children: React.ReactNode }` — `num` REQUIRED, a two-digit string like `"01"`. Numbering assignment (used by every later section task): About `01`, Selected work `02`, Experience `03`, Numbers+toolkit `04`, Homelab `05`, Writeups `06`, Contact `07`.

- [ ] **Step 1: Rewrite `components/Section.tsx`**

```tsx
import MotionReveal from "./MotionReveal";

export default function Section({
  id,
  num,
  label,
  title,
  children,
}: {
  id: string;
  num: string;
  label: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-content scroll-mt-16 px-5 py-16 sm:py-20">
      <MotionReveal>
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-lg font-semibold text-signal sm:text-xl">
            {num}
          </span>
          <span className="eyebrow whitespace-nowrap">{label}</span>
          <span className="rule self-center" />
        </div>
        {title && (
          <h2 className="mt-5 font-sans text-2xl font-bold tracking-tight text-text sm:text-3xl">
            {title}
          </h2>
        )}
      </MotionReveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
```

(Note: the `// ` prefix moves out of the eyebrow — the number replaces it. `.eyebrow` class itself is unchanged.)

- [ ] **Step 2: Pass `num` at every call site**

In `components/Sections.tsx`: `About` → `num="01"`, `Work` → `num="02"`, `Experience` → `num="03"`, `Skills` → `num="04"` (renamed in Task 7), `Homelab` → `num="05"`, `Contact` → `num="07"`.
In `components/WriteupsTeaser.tsx`: `num="06"`.

- [ ] **Step 3: Reorder `app/page.tsx`**

```tsx
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Homelab />
        <WriteupsTeaser />
        <Contact />
      </main>
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: every section header reads `NN label ————`, numbers 01–07 in page order About, Work, Experience, Skills, Homelab, Writeups, Contact.

- [ ] **Step 5: Commit**

```bash
git add components/Section.tsx components/Sections.tsx components/WriteupsTeaser.tsx app/page.tsx
git commit -m "feat: numbered editorial section headers and new homepage order"
```

---

### Task 5: Hero — oversized name, typing terminal, scanline

**Files:**
- Create: `components/TypeLine.tsx`
- Modify: `components/Hero.tsx`
- Modify: `app/globals.css` (scanline)

**Interfaces:**
- Consumes: tokens, `.grid-bg`.
- Produces: `TypeLine` client component: props `{ text: string; prefix?: string; speed?: number; startDelay?: number; className?: string }` (`speed` = ms per char, default 35; `startDelay` default 400ms). Reused by Task 11 (404 page). `.scanline` CSS class.

- [ ] **Step 1: Create `components/TypeLine.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";

export default function TypeLine({
  text,
  prefix = "$ ",
  speed = 35,
  startDelay = 400,
  className = "",
}: {
  text: string;
  prefix?: string;
  speed?: number;
  startDelay?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      setStarted(true);
      return;
    }
    const t = window.setTimeout(() => setStarted(true), startDelay);
    return () => window.clearTimeout(t);
  }, [startDelay, text.length]);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const t = window.setTimeout(() => setCount((c) => c + 1), speed);
    return () => window.clearTimeout(t);
  }, [started, count, speed, text.length]);

  return (
    <span className={`font-mono ${className}`}>
      <span aria-hidden className="select-none text-faint">
        {prefix}
      </span>
      <span aria-hidden className="text-signal">
        {text.slice(0, count)}
      </span>
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] bg-signal animate-blink"
      />
      <span className="sr-only">
        {prefix}
        {text}
      </span>
    </span>
  );
}
```

- [ ] **Step 2: Add `.scanline` to `globals.css`** (in `@layer components`, keyframes at file end)

```css
  /* slow phosphor sweep over the hero grid */
  .scanline {
    position: absolute;
    left: 0;
    right: 0;
    height: 40%;
    background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--signal) / 0.05),
      transparent
    );
    animation: scan 7s linear infinite;
  }
```

```css
@keyframes scan {
  0% {
    top: -45%;
  }
  100% {
    top: 105%;
  }
}
```

- [ ] **Step 3: Rewrite `components/Hero.tsx`**

```tsx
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
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: name renders huge (two lines, cursor suffix), terminal box types itself once after ~0.4s with blinking cursor, scanline sweeps slowly, entrance staggers eyebrow→name→terminal→thesis→CTAs. Reduced-motion emulation: terminal text fully rendered immediately, no sweep. Mobile width: name doesn't overflow.

- [ ] **Step 5: Commit**

```bash
git add components/TypeLine.tsx components/Hero.tsx app/globals.css
git commit -m "feat: editorial hero with typing terminal and scanline ambience"
```

---

### Task 6: Work + Experience feature rows

**Files:**
- Modify: `components/Sections.tsx` (the `Work` and `Experience` functions)

**Interfaces:**
- Consumes: `Section` (`num`), `MotionReveal`, `shadow-glow`.
- Produces: nothing consumed later; visual pattern reference for Task 9 rows: `rounded-lg border border-line border-l-2 border-l-signal bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal hover:shadow-glow`.

- [ ] **Step 1: Rewrite `Work` in `components/Sections.tsx`**

Full-width stacked rows replace the 2-col grid:

```tsx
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
```

- [ ] **Step 2: Restyle `Experience` rows**

Same family, neutral left edge. In the `Experience` function change the `<article>` class to:

```tsx
            <article className="rounded-lg border border-line border-l-2 border-l-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-faint">
```

Keep the heading/period/badge/bullets markup as-is (already matches spec).

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: work items are full-width rows with green left edge; hover lifts with green glow and slides the arrow; internal SecDashboard row shows the badge and no link. Both themes look right.

- [ ] **Step 4: Commit**

```bash
git add components/Sections.tsx
git commit -m "feat: full-width feature rows for work and experience"
```

---

### Task 7: Numbers + toolkit bento

**Files:**
- Modify: `content/data.ts`
- Create: `components/StatTile.tsx`
- Modify: `components/Sections.tsx` (rename `Skills` → `Toolkit`), `app/page.tsx` (import)

**Interfaces:**
- Consumes: `Section`, `MotionReveal`, framer-motion.
- Produces: `Stat` type `{ label: string; value: number; suffix?: string }` and `stats: Stat[]` export in `content/data.ts`; `StatTile` client component with props `Stat`; `Toolkit` section component exported from `Sections.tsx` (replaces `Skills` export).

- [ ] **Step 1: Add stats to `content/data.ts`** (after the `skills` export)

```ts
export type Stat = { label: string; value: number; suffix?: string };

// Real numbers only — leave empty until you have figures you can stand behind.
// Example: { label: "findings reported", value: 120, suffix: "+" }
export const stats: Stat[] = [];
```

- [ ] **Step 2: Create `components/StatTile.tsx`**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, useSpring } from "framer-motion";
import type { Stat } from "@/content/data";

export default function StatTile({ label, value, suffix = "" }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const spring = useSpring(0, { stiffness: 80, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => spring.on("change", (v) => setDisplay(Math.round(v))), [spring]);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    spring.set(value);
  }, [inView, reduce, value, spring]);

  return (
    <div ref={ref} className="rounded-lg border border-line bg-panel p-5">
      <div className="font-sans text-3xl font-extrabold text-text sm:text-4xl">
        {display}
        {suffix}
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-faint">
        {label}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Replace `Skills` with `Toolkit` in `components/Sections.tsx`**

Update the import at the top of the file to include `stats`:

```tsx
import {
  about,
  experience,
  work,
  skills,
  stats,
  homelab,
  site,
} from "@/content/data";
```

Add `import StatTile from "./StatTile";` and replace the whole `Skills` function with:

```tsx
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
```

- [ ] **Step 4: Update `app/page.tsx`**

Change the import and usage: `Skills` → `Toolkit`.

```tsx
import { About, Experience, Work, Toolkit, Homelab, Contact } from "@/components/Sections";
```

and in JSX replace `<Skills />` with `<Toolkit />`.

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: section `04 numbers + toolkit` shows one full-width toolkit panel with grouped chips (stats array is empty). Temporarily set `stats = [{ label: "years", value: 4, suffix: "+" }]` in `data.ts`, reload: stat tile counts up on scroll-into-view, toolkit spans 3 columns. Revert stats to `[]` before committing.

- [ ] **Step 6: Commit**

```bash
git add content/data.ts components/StatTile.tsx components/Sections.tsx app/page.tsx
git commit -m "feat: numbers + toolkit bento with count-up stat tiles"
```

---

### Task 8: Homelab status board + contact polish

**Files:**
- Modify: `components/Sections.tsx` (`Homelab`, `Contact`)
- Modify: `app/globals.css` (pulse dot)

**Interfaces:**
- Consumes: `Section`, `MotionReveal`.
- Produces: `.pulse-dot` CSS class (decorative — spec forbids implying real monitoring).

- [ ] **Step 1: Add `.pulse-dot` to `globals.css`** (in `@layer components`, keyframes at file end)

```css
  /* decorative pulse for homelab tiles — styling, not real health data */
  .pulse-dot {
    @apply inline-block h-1.5 w-1.5 rounded-full bg-signal;
    animation: soft-pulse 2.4s ease-in-out infinite;
  }
```

```css
@keyframes soft-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}
```

- [ ] **Step 2: Restyle `Homelab` tiles in `components/Sections.tsx`**

Replace the `<a>` block inside the services map with:

```tsx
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
```

(Section heading, blurb, and compose/tunnel footnote stay as they are; `num="05"` already set in Task 4.)

- [ ] **Step 3: Contact unchanged content, verify styling only**

`Contact` already matches spec (email primary button, socials secondary). Confirm `num="07"` from Task 4 and leave the rest.

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: homelab tiles pulse softly, lift + glow on hover; nothing on the page claims live monitoring; contact renders correctly in both themes.

- [ ] **Step 5: Commit**

```bash
git add components/Sections.tsx app/globals.css
git commit -m "feat: homelab status-board tiles with decorative pulse"
```

---

### Task 9: Writeups teaser + writeups index restyle

**Files:**
- Modify: `components/WriteupsTeaser.tsx`
- Modify: `app/writeups/page.tsx`

**Interfaces:**
- Consumes: `Section` (`num="06"`), `MotionReveal`, row hover pattern from Task 6.
- Produces: nothing consumed later.

- [ ] **Step 1: Teaser rows in `components/WriteupsTeaser.tsx`**

Keep the list-row shape (minimal per spec), restyle the row Link:

```tsx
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
```

(Everything else in the file — blurb, "All writeups →" link, `num="06"` from Task 4 — stays.)

- [ ] **Step 2: Feature rows in `app/writeups/page.tsx`**

Replace the list block (the `div.mt-10` and its contents) with panel rows and add tag chips:

```tsx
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
```

Also restyle the page heading to match the editorial spine — replace the eyebrow/h1 block:

```tsx
        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-mono text-lg font-semibold text-signal">//</span>
          <span className="eyebrow whitespace-nowrap">writeups</span>
          <span className="rule self-center" />
        </div>
        <h1 className="mt-5 font-sans text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Notes from the lab
        </h1>
```

Note: if `w.tags` is not part of the teaser/index metadata type in `lib/writeups.ts`, check the exported type first — the frontmatter includes `tags`, so the meta type should already expose it. Do NOT modify `lib/writeups.ts` logic; if `tags` is genuinely absent from the type, drop the tags block from the index row instead.

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev at `/writeups` and homepage teaser: rows hover-glow, tags render (one post: "setting-up-the-lab"), both themes fine.

- [ ] **Step 4: Commit**

```bash
git add components/WriteupsTeaser.tsx app/writeups/page.tsx
git commit -m "feat: writeups teaser and index feature rows"
```

---

### Task 10: Article page — reading progress

**Files:**
- Create: `components/ReadingProgress.tsx`
- Modify: `components/StatusBar.tsx` (fill the progress slot)
- Modify: `app/writeups/[slug]/page.tsx` (pass `progress`)

**Interfaces:**
- Consumes: `StatusBar` `progress` prop stub from Task 2.
- Produces: `ReadingProgress` client component (no props), rendered absolutely against the StatusBar's sticky container.

- [ ] **Step 1: Create `components/ReadingProgress.tsx`**

```tsx
"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-0 right-0 h-px origin-left bg-signal"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
```

- [ ] **Step 2: Fill the slot in `components/StatusBar.tsx`**

Add `import ReadingProgress from "./ReadingProgress";` and replace the slot comment + `{progress && null}` with:

```tsx
      {progress && <ReadingProgress />}
```

The sticky wrapper div already has no `position: relative` — add `relative` to its className:

```tsx
    <div className="relative sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
```

- [ ] **Step 3: Pass the prop in `app/writeups/[slug]/page.tsx`**

```tsx
      <StatusBar progress />
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: open the writeup article — green hairline under the status bar fills as you scroll; homepage and index show no hairline. Prose readable in BOTH themes (code blocks, blockquote, links — they inherit tokens from Task 1). Reduced motion: no hairline.

- [ ] **Step 5: Commit**

```bash
git add components/ReadingProgress.tsx components/StatusBar.tsx "app/writeups/[slug]/page.tsx"
git commit -m "feat: reading progress hairline on writeup articles"
```

---

### Task 11: Terminal 404

**Files:**
- Modify: `app/not-found.tsx`

**Interfaces:**
- Consumes: `TypeLine` from Task 5.
- Produces: nothing.

- [ ] **Step 1: Rewrite `app/not-found.tsx`**

```tsx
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
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npm run build`, then dev: visit `/nope` — terminal card renders, `echo` line types itself, link home works, both themes fine.

- [ ] **Step 3: Commit**

```bash
git add app/not-found.tsx
git commit -m "feat: terminal-styled 404 page"
```

---

### Task 12: Final verification sweep

**Files:** none created — fixes only if checks fail.

**Interfaces:** none.

- [ ] **Step 1: Clean build + lint**

Run: `npx tsc --noEmit && npm run lint && npm run build`
Expected: all clean. Fix anything that isn't, commit fixes as `fix: …`.

- [ ] **Step 2: Cross-theme, cross-page manual pass**

In `npm run dev`, check every page (/, /writeups, /writeups/setting-up-the-lab, /nope) in BOTH themes at mobile (375px) and desktop (1280px) widths. Checklist:
- No unreadable text (especially muted/faint on light theme).
- No layout overflow (hero name at 375px).
- Theme persists across navigation and reload, no flash.
- All severity dots in footer visible in both themes.

- [ ] **Step 3: Reduced-motion pass**

DevTools → emulate `prefers-reduced-motion: reduce`. Checklist: no scanline sweep, no radar ring, no pulse, typing renders complete instantly, reveals appear without motion, no reading-progress bar. (CSS loops are killed by the global media rule; TypeLine/StatTile/MotionReveal/ReadingProgress handle it in JS.)

- [ ] **Step 4: Contrast + Lighthouse**

Run Lighthouse (Chrome DevTools, mobile) on `/` in a production build (`npm run build && npm run start`):
- Performance ≥ 95, Accessibility ≥ 95.
- If accessibility flags contrast on muted/faint text, darken the light-theme values of `--muted`/`--faint` in `globals.css` (e.g. muted `81 100 86`, faint `107 125 112`) and re-run.

- [ ] **Step 5: Final commit (if any fixes were made)**

```bash
git add -A && git commit -m "fix: verification sweep adjustments"
```

---

## Self-Review Notes

- Spec coverage: tokens+theming (T1–2), motion system (T3, T5, T7, T10 + CSS in T2/T8), homepage composition (T4–8), writeups (T9–10), 404 (T11), verification (T12). Stats supplied later by user — section renders without tiles (T7 handles 0-stats case explicitly).
- Type consistency: `Stat` defined once in `content/data.ts`, imported by `StatTile`; `MotionReveal` keeps old `Reveal` prop contract (ms delay); `Section.num` threaded through all call sites in T4 before any section restyle.
- OG image regeneration deliberately out of scope (not in spec).
