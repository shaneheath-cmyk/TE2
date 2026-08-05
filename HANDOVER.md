# TE2 Website — Session Handover

Read this first if you are a new Claude session picking up this project. It exists
because sessions have no memory of each other; keep it updated as work progresses.

## Project

Public marketing website rebuild for **Tablelands Explosives.2 (TE2)** —
tablelandsexplosives2.com.au. Owner: Guy Heath (MD & Shotfirer). Built per an
approved build brief; brand is the canonical bold black/red/yellow suite with the
bandit-and-bomb mark (PMAJ override applied).

## Current state (2026-07-29)

- **Stage 1 (foundation) + Stage 2 (homepage): COMPLETE** — on branch
  `stage-1-2-foundation-homepage`, open as **PR #1** → `main`.
- All 10 homepage sections built. Contact details (phone, email, ABN, postal
  address, Guy's name/role) are verified against the live site and business card
  — see `src/lib/business.js`. Everything unverified (years of experience,
  project counts, licences, testimonials, project imagery, Guy's portrait) is
  deliberately marked **TBD**, per the brief's "do not invent" list.
- Every non-homepage route renders a "next build stage" placeholder
  (`src/pages/ComingSoon.jsx`) — no dead links.
- Logo assets in `src/assets/brand/` are web-optimised crops from the approved
  brand suite sheet (source references in `design/brand-reference/`).
  `logo-submark.png` is currently unused by the site.
- Contact form on the homepage is a demo only — not connected to any endpoint
  or to TE2 Wedge intake yet.
- **Staff intranet added** at `/intranet` (branch `intranet-systems-hub`). It is a
  systems hub, not part of the public site: its own dark chrome via
  `src/components/intranet/IntranetLayout.jsx`, deliberately outside `SiteLayout`.
  Four systems are listed — TE2 Wedge, BlastForge Pro, BlastMaster Training and
  the Client Portal — from the single registry in `src/lib/apps.js`. The website
  links in from the homepage Systems section and the footer Account column.
- All three Base44 apps are now **published and wired in** (owner supplied the
  addresses; each confirmed returning 200):
  TE2 Wedge → `wedge-copy-e029fba6.base44.app`,
  BlastForge Pro → `blast-forge-flow.base44.app`,
  BlastMaster Training → `blast-master-sync.base44.app`.
  Base44's assigned slugs bear little relation to the app names, so they are not
  derivable — copy them from the Base44 dashboard, never regenerate them.
  Any future system with an unconfirmed address keeps `url: null` and renders a
  "link pending" badge rather than a dead link.
- `vercel.json` was missing entirely despite the note below calling it required, so
  every deep link — `/intranet` included — would have 404'd on refresh. It was committed
  with the SPA rewrite; see Hosting below, as it is now scheduled for removal.
- **SSOT** and **Library** were added to `src/lib/apps.js` with `url: null`, rendering
  through the link-pending path. **Their names and copy are placeholders** — correct them
  alongside the real addresses.
- **TE2 is a client of Phalanx Prime.** Training and shot records carry a **7-year
  retention** obligation. Those records currently live in Base44 (Wedge, BlastMaster
  Training) — a builder default, not a decision. Records should **not** be
  Base44-datastore-dependent; the likely shape is Base44 as workflow/UI layer with the
  system of record moved to TE2's own store plus scheduled archival. That is a build,
  not a config change.

## Hosting

**Vercel is DEPRECATED for this project. Do not reintroduce it.**

It was deprecated once already and came back because this file still listed it as
the preview target with no note that it had been retired — so every new session read
that and rebuilt on it. `vercel.json` was even committed in the process. The
deprecation lived in conversation; the instruction to use it lived here, and the repo
won. If you find yourself reaching for Vercel, that is this loop repeating.

- **Target: `pax_node_2` (Vultr).** Phalanx Digital is hosted on `_2` and is the
  front-facing surface for apps and digital builds; it absorbs the TE2 and Freelance
  Administration builds. `pax_node_1` carries Phalanx Prime — surfaces not aligned to PD.
- A persistence engine is wired to both nodes: `_1` is master, `_2` achieves state
  through a feed from `_1`. **Direction of flow for record data is not yet pinned** —
  resolve before any client data lands (TE2 carries 7-year retention).
- The site is a pure static Vite SPA — no `api/`, no serverless functions, no SSR. The
  only hosting requirement is a SPA fallback rewrite: one `try_files` line in nginx or
  Caddy. `vercel.json` is the Vercel spelling of that and should be deleted once the
  node config replaces it.
- Prefer Caddy for automatic Let's Encrypt certs. **Gate:**
  `forge.phalanxprime.com.au` currently serves over HTTP with no working TLS — prove the
  cert pattern there before moving any hostname onto self-hosted infrastructure.

## Domains

- `te2.website` and `te2.app` are registered at VentraIP (2026-07-31) and both still
  resolve to the parking page `103.42.108.46`. Neither points at anything real yet.
- **`.app` is HSTS-preloaded at the TLD level** — Chrome never permits plain HTTP on it,
  so a cert failure there is a total outage with no fallback. `curl` will show you the
  parking page over HTTP and mislead you; browsers will not.
- Intended split: `te2.website` carries the site, intranet, BlastForge, portal, SSOT and
  Library; `te2.app` carries Wedge and Training. Recorded per-system as `home` in
  `src/lib/apps.js` — documentation only, nothing reads it.
- Base44 attaches **one custom domain per app**, so two apps cannot share one bare
  domain as paths — subdomains are required.
- Tiles still point at the working `base44.app` addresses. Switching a system to its real
  hostname is a one-line `url` change, once that hostname actually serves with a valid cert.

## Next steps (pending owner sign-off on homepage direction)

1. Owner reviews preview and signs off homepage direction.
2. Merge PR #1.
3. Stage 3: build out the placeholder pages (About Guy, Services detail pages,
   Industries, Projects, Consulting, Training, Contact, Capability Statement).
4. Wire the contact/enquiry form to a production endpoint + TE2 Wedge intake.
5. Supply and drop in TBD content: portrait, project case studies, imagery.

## Rules of engagement (learned the hard way)

- This repo is the ONLY scope of the TE2 website work. Do not touch the `exos`
  repo, the Base44 apps, or anything else unless explicitly instructed — EXOS is
  a separate project and is not to be merged or linked with this build.
- A separate sister site ("Freelance Administration") has its own repo and its
  own Vercel preview; same delivery pattern, separate project.
- Update this file in the same commit as any significant change.
