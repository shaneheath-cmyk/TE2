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
- `vercel.json` was missing entirely despite the Preview note below calling it
  required, so every deep link — `/intranet` included — would have 404'd on
  refresh in the deployed preview. It is now committed with the SPA rewrite.

## Preview

- Vercel project: `tablelands-explosives-2` (team: phalanx-prime), preview target.
- Deployed: https://tablelands-explosives-2-23pk3a9ri-phalanx-prime.vercel.app
  (stable alias: tablelands-explosives-2-shaneheath-cmyk-phalanx-prime.vercel.app).
  Vercel preview protection may require a Vercel login to view.
- `vercel.json` SPA rewrite is required so client-side routes survive refresh.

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
