# Portfolio Redesign — Design Spec

**Date:** 2026-07-04
**Status:** Approved (brainstorm with visual companion; all choices user-selected)
**Scope:** Whole site — homepage, writeups index, writeup articles, 404.

## Goal

Turn the current visually quiet, dark-only portfolio into an eye-catching, designed-feeling site while keeping the security-console identity. Three locked decisions:

1. **Layout:** Ops-Editorial Hybrid — editorial spine (oversized type, numbered sections, hairline rules) with per-section treatments (feature rows, bento cluster, status board).
2. **Palette:** Phosphor ⇄ Forest — dual-theme brand with a light/dark toggle. Terminal green on near-black in dark mode; forest green on fresh white-green in light mode.
3. **Motion:** Rich but tasteful — typing hero, ambient grid + scanline, hover lift + glow, scroll blur-rise stagger, live status elements, smooth theme morph. Framer Motion approved as the only new dependency.

## 1. Visual System

### 1.1 Color tokens

Tokens become CSS variables defined in `app/globals.css` under `:root[data-theme="dark"]` and `:root[data-theme="light"]`. `tailwind.config.ts` color entries point at the variables, so existing utility class names keep working and all components are theme-agnostic.

| token   | dark (Phosphor) | light (Forest) | role |
|---------|-----------------|----------------|------|
| ink     | `#070D0A`       | `#F4F8F4`      | page background |
| panel   | `#0D1712`       | `#FFFFFF`      | card/panel surface |
| panel-2 | `#12201A`       | `#EDF4ED`      | nested surface (code bg etc.) |
| line    | `#1E3327`       | `#DCE8DC`      | borders, rules |
| text    | `#E4F5EA`       | `#14211A`      | primary text |
| muted   | `#7FA38C`       | `#5B6E60`      | secondary text |
| faint   | `#527A61`       | `#7C8F81`      | tertiary text |
| signal  | `#4ADE80`       | `#15803D`      | single brand accent |
| crit    | `#F0565C`       | `#DC2626`      | severity: critical |
| high    | `#F4A340`       | `#C2410C`      | severity: high |
| med     | `#E3C74A`       | `#CA8A04`      | severity: medium |
| low     | `#4ADE80`       | `#15803D`      | severity: low (green family, matches signal) |

Accent-as-text meets WCAG AA on its background in both modes. Selection color, focus ring, and `::selection` re-point to `signal`.

### 1.2 Theme mechanics

- `data-theme="dark|light"` attribute on `<html>`.
- Default follows `prefers-color-scheme`; explicit user choice persisted in `localStorage` (`theme` key).
- Inline `<script>` in `<head>` reads storage/system pref and sets the attribute before first paint — no flash of wrong theme.
- `ThemeToggle` client component in the status bar (`☾ / ☀`).
- Theme switch animates: ~300ms CSS transition on background/color/border of surfaces ("theme morph"). `color-scheme` CSS property updated per theme so form controls/scrollbars match.
- `<meta name="theme-color">` provided for both modes.

### 1.3 Typography

- Fonts unchanged: IBM Plex Sans (body) + IBM Plex Mono (labels, terminal, code).
- Hero name becomes the page's display element: weight 700–800, `clamp(3rem, 8vw, 6rem)`, tight leading/letter-spacing, green terminal cursor `_` suffix.
- Section headers: mono number (`01`–`07`) in signal + mono uppercase label + hairline rule filling remaining width (`SectionHead` component).

## 2. Homepage Composition

Top to bottom:

1. **Status bar** (sticky): domain + availability dot with radar-ring pulse + "open to opportunities" + theme toggle. No fake uptime/telemetry — everything shown must be true.
2. **Hero**: eyebrow `// product security engineer`; oversized two-line name with blinking cursor; terminal box that types `$ whoami → breaks things, then fixes the pipeline`; two CTAs (See the work / Get in touch). Background: faint phosphor grid + slow scanline sweep, radial-masked toward top.
3. **01 · About**: prose left + compact mono fact panel right (role / based / degree / focus). Existing content, restyled.
4. **02 · Selected work**: full-width feature rows (replaces 2-col card grid). Green left-edge accent, kind eyebrow, title, summary, stack chips inline, hover lift + glow. Internal items keep the "internal — architecture level" badge; SecDashboard remains architecture-level only (guardrail).
5. **03 · Experience**: rows in the same family, neutral left edge, mono period. Bullet points preserved.
6. **04 · Numbers + toolkit**: bento cluster — small stat tiles (count-up numbers; real values supplied by user in `data.ts`; section renders without stat tiles until values exist) + one wide toolkit tile spanning remaining columns, containing skill chips grouped under the existing category labels. Replaces the 4-column skills grid; all skills content preserved.
7. **05 · Homelab**: live status board — service tiles with pulsing green dot + service name + host + note. Blurb above, "single docker compose · cloudflare tunnel" note below. **Dots are decorative** — no real health checks (possible future enhancement, out of scope).
8. **06 · Writeups teaser**: minimal list rows `→ title · date`, link to `/writeups`.
9. **07 · Contact**: existing content, restyled buttons (email primary, socials secondary).
10. **Footer**: severity-scale legend stays (brand signature) with updated `low` color; copyright line unchanged.

Content source remains `content/data.ts`. Only addition: `stats` array (label + value + suffix). No content rewrites.

## 3. Subpages

### 3.1 Writeups index (`/writeups`)

Same status bar + numbered-spine language. Each writeup = feature row: title, date, platform + difficulty badges, tag chips, summary, hover lift + glow. No tag filtering (YAGNI with one post).

### 3.2 Writeup article (`/writeups/[slug]`)

- `.prose-writeup` styles converted from hardcoded dark hexes to tokens — readable in both themes, including code blocks (`panel-2` background, theme-aware).
- Reading-progress hairline (signal fill) under the status bar.
- `//` heading markers stay.

### 3.3 404

Terminal-styled: `$ cat /requested/page` → `cat: no such file or directory` with typing effect + link home.

## 4. Motion System

| element | motion | engine |
|---|---|---|
| hero entrance | stagger: eyebrow → name → terminal typing → CTAs (one-shot on load) | CSS |
| terminal line | character typing + persistent cursor blink | CSS/`TypeLine` client component |
| section entry | blur-rise stagger on scroll into view, once per element | Framer Motion `whileInView` |
| work/experience/writeup rows | hover: lift ~4px, border ignites signal, soft glow shadow, arrow slides right | CSS transitions |
| status dot | radar ring pulse, infinite | CSS |
| homelab dots | soft opacity pulse, infinite | CSS |
| stat numbers | count-up on first view | Framer Motion spring |
| theme toggle | ~300ms palette crossfade | CSS |

Division of labor: CSS owns ambient/infinite loops (cheap, no JS); Framer Motion owns scroll choreography and count-ups only. Server components stay server; motion lives in leaf client components.

**Reduced motion:** all of the above gated behind `prefers-reduced-motion` — loops stop, typing renders instantly, reveals appear without transition. Extends the existing pattern in `globals.css` and `Reveal`.

## 5. Technical Architecture

### New/changed pieces

- **Dependency:** `framer-motion` (only new dep).
- **New components:** `ThemeToggle`, `TypeLine`, `SectionHead`, `MotionReveal` (replaces `Reveal`), `StatTile`.
- **Changed:** `globals.css` (token vars, theme transition, prose re-token), `tailwind.config.ts` (vars), `layout.tsx` (head script, theme-color meta), `StatusBar`, `Hero`, `Sections.tsx` (restyle + bento), `WriteupsTeaser`, `Footer`, writeups pages, `not-found.tsx`, `content/data.ts` (+`stats`).

### What does not change

- Fully static site — no APIs, no server state, no data fetching.
- Content model, writeups MDX pipeline, `lib/writeups.ts`.
- Git identity/remote guardrails (personal identity local override, `github-shivam-riyar` SSH alias). SecDashboard stays architecture-level only.

## 6. Verification

No test framework added (static portfolio). Checklist:

- `npm run build` and lint pass clean.
- Manual visual pass: both themes × mobile + desktop × all pages (home, writeups index, article, 404).
- Theme toggle: no flash on load, persists across reloads, follows system default when unset.
- `prefers-reduced-motion`: no infinite loops, instant reveals, typing renders complete.
- Contrast spot-check (accent-as-text, muted text) meets AA in both themes.
- Lighthouse: performance ≥ 95, accessibility ≥ 95 on homepage.

## Design Artifacts

Brainstorm mockups (layout options, palette rounds, animation demos, final composite in both themes) persisted under `.superpowers/brainstorm/74627-1783155087/content/` (gitignored).
