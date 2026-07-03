# shivamriyar.com — portfolio

A Next.js (App Router) + Tailwind portfolio with an MDX-powered writeups blog.
Security-console visual direction: deep blue-slate ink, IBM Plex type, a single
signal-amber accent, and a sticky console status bar.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a **new GitHub repo** (your personal account, `shivam-riyar`).
2. In Vercel: **New Project → Import** that repo. Framework preset auto-detects Next.js — no config needed.
3. Add your domain under **Project → Settings → Domains** → `shivamriyar.com`.
   Vercel gives you the DNS records to point there. (You currently run the site
   elsewhere, so update DNS to Vercel when you're ready to cut over.)

## Edit your content

Almost everything lives in one typed file:

- **`content/data.ts`** — name, role, socials, about, experience, work, skills, homelab links.
  - `site.available` toggles the "open to opportunities" pill.
  - `site.socials` — add your HackTheBox / TryHackMe URLs when you have them; empty
    entries are hidden automatically.
  - Work items with `internal: true` render as "not publicly available" (used for SecDashboard).
  - Fill in the empty `href` fields for the research paper and thesis when you have links.

## Add a writeup

Drop a new `.mdx` file in **`content/writeups/`**. Frontmatter drives the listing:

```mdx
---
title: "Blue — TryHackMe"
date: "2026-07-15"
summary: "One-line hook for the listing."
tags: ["windows", "smb", "eternalblue"]
platform: "TryHackMe"
difficulty: "Easy"
---

## Recon
...
```

The file name becomes the URL (`content/writeups/blue.mdx` → `/writeups/blue`).
Listings sort by `date` automatically. No layout changes needed.

## Design tokens

Colors and fonts are defined in `tailwind.config.ts` (`ink`, `panel`, `line`,
`text`, `muted`, `signal`, plus a severity scale used in the footer legend).
Global and MDX-article styles are in `app/globals.css`.

## Notes

- Only the personal GitHub (`shivam-riyar`) is linked. The work account is
  deliberately kept off the site.
- SecDashboard is described at architecture level only — no code, screenshots, or
  internal data.
