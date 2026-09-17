# TE2 Website — Session Handover

Read this first if you are a new Claude session picking up this project. It exists
because sessions have no memory of each other; keep it updated as work progresses.

## Project

Public marketing website rebuild for **Tablelands Explosives.2 (TE2)** —
tablelandsexplosives2.com.au. Owner: Guy Heath (MD & Shotfirer). Built per an
approved build brief; brand is the canonical bold black/red/yellow suite with the
bandit-and-bomb mark (PMAJ override applied).

## Current state (2026-09-17)

- **Stage 1 (foundation) + Stage 2 (homepage): COMPLETE.** Consolidated onto `main`
  on 17 Sep 2026. `main` had sat at the initial commit while all the work lived on
  two divergent branches (`stage-1-2-foundation-homepage` and
  `intranet-systems-hub`), each holding work the other lacked. Both are merged; `main`
  is now the trunk and the only branch to build from.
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
- **Staff intranet** at `/intranet`, now on `main`. It is a
  systems hub, not part of the public site: its own dark chrome via
  `src/components/intranet/IntranetLayout.jsx`, deliberately outside `SiteLayout`.
  Four systems are listed — TE2 Wedge, BlastForge Pro, BlastMaster Training and
  the Client Portal — from the single registry in `src/lib/apps.js`. The website
  links in from the homepage Systems section and the footer Account column.
- **The Base44 apps are being rebuilt as standalone applications** under direct
  control (owner decision, 17 Sep 2026), so they can be deployed on `te2.app`
  subdomains rather than depending on a third-party builder. Until each rebuild
  lands, the intranet tiles still point at the published Base44 addresses below.
  Treat those as temporary, and expect them to be replaced rather than maintained:
  TE2 Wedge → `wedge-copy-e029fba6.base44.app`,
  BlastForge Pro → `blast-forge-flow.base44.app`,
  BlastMaster Training → `blast-master-sync.base44.app`.
  Base44's assigned slugs bear little relation to the app names, so they are not
  derivable — copy them from the Base44 dashboard, never regenerate them.
  Any future system with an unconfirmed address keeps `url: null` and renders a
  "link pending" badge rather than a dead link.
- `vercel.json` carries the SPA rewrite, without which every deep link — `/intranet`
  included — 404s on refresh. It is **required**, not scheduled for removal; that note
  belonged to the superseded self-hosting plan.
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

**Target: Vercel, connected to this repo. Decision by PMAJ / Shane Heath, 17 Sep 2026.**

This reverses the deprecation recorded here on 31 Jul 2026. That note was correct
at the time and its reasoning was sound; the ground moved underneath it:

- **`pax_node_2` (Vultr) no longer exists.** The instance was destroyed. Every plan
  in the previous note that targeted `_2` is void, not deferred.
- `pax_node_1` (`139.180.179.216`) is alive and serving — nginx 1.24 fronting a
  proxy, per-host routing configured, `gustavflemming.com.au`,
  `collectivewritings.com.au` and `phalanxprime.com.au` all return 200 from it. A bare-IP
  request returns 503 because the default backend has no upstream; that is normal and
  is not an outage.

The previous note's real lesson still stands and is why this section is written at
length rather than amended in passing: *a decision that lives only in conversation
loses to an instruction that lives in the repo.* If hosting changes again, change it
here in the same commit, or the next session will rebuild toward whatever this file
says.

- The site is a pure static Vite SPA — no `api/`, no serverless functions, no SSR.
  The only hosting requirement is a SPA fallback rewrite. `vercel.json` carries it.
- **Still open, and it predates the hosting question:** the persistence engine's
  direction of flow for record data is not pinned. TE2 carries a 7-year retention
  obligation. Resolve before any client record data lands anywhere.

## Domains

Split agreed with PMAJ, 17 Sep 2026. This **replaces** the split recorded on
31 Jul — the roles of `te2.app` and `te2.website` are reversed from that version.

| domain | role | audience |
|---|---|---|
| `tablelandsexplosives2.com.au` | public site, marketing, training portal | customers |
| `te2.app` | operational portal, intranet, blast planning | staff |
| `te2.website` | **held, unpointed** — reserved for a possible civil construction arm, deliberately kept separate from drill and blast | — |

- Staff systems sit on **subdomains of `te2.app`**, not across separate domains.
  This is a security decision, not a cosmetic one: browsers will not share a session
  cookie across `te2.app` and `te2.website`, so gating one from the other would mean
  hand-rolling a cross-domain token handoff. Subdomains of one registrable domain
  share a session for free, and gating becomes a permission check.
- **`.app` is HSTS-preloaded at the TLD level** — browsers never permit plain HTTP on
  it, so a certificate failure there is a total outage with no fallback. `curl` will
  happily show you an HTTP response and mislead you; a browser will show nothing.
  Confirm the certificate in a browser before telling anyone to use a `te2.app`
  address.
- Current DNS state (17 Sep 2026): `te2.app` carries **two** A records —
  `103.42.108.46` (VentraIP parking) and `139.180.179.216` (pax_node_1). It needs
  reducing to a single record pointing at Vercel, not editing in place.
  `te2.website` points at pax_node_1 and should be left unpointed until the civil
  arm exists.
- The former "one custom domain per Base44 app" constraint no longer applies: the
  apps are being rebuilt as standalone applications under direct control, so
  subdomain layout is now a free choice rather than a workaround.

## Next steps

**Done (17 Sep 2026):** branches consolidated onto `main`; hosting and domain
decisions corrected below.

1. **Connect this repo to the Vercel project** (`tablelands-explosives-2`,
   team `phalanx-prime`) so pushes to `main` deploy, as the sister Freelance
   Administration project now does.
2. **Point `te2.app` at Vercel** — add the domain in the Vercel project *first*, then
   reduce its two A records to the single one Vercel asks for. Confirm in a browser,
   not with `curl`: see the HSTS note under Domains.
3. **Rebuild the three apps as standalone applications**, decoupled from Base44:
   blast planning, training, and the client portal. Each becomes its own repo and
   Vercel project on a `te2.app` subdomain, sharing a session with the portal.
4. Stage 3: build out the placeholder pages (About Guy, Services detail pages,
   Industries, Projects, Consulting, Training, Contact, Capability Statement).
5. Wire the contact/enquiry form to a production endpoint and TE2 Wedge intake.
6. Supply and drop in TBD content: portrait, project case studies, imagery.
7. **Marcus Core** provides the agentic layer for TE2 once complete. It attaches as
   its own surface; nothing in the build above depends on it.

## Rules of engagement (learned the hard way)

- This repo is the ONLY scope of the TE2 website work. Do not touch the `exos`
  repo, the Base44 apps, or anything else unless explicitly instructed — EXOS is
  a separate project and is not to be merged or linked with this build.
- A separate sister site ("Freelance Administration") has its own repo and its
  own Vercel preview; same delivery pattern, separate project.
- Update this file in the same commit as any significant change.
