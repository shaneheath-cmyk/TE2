# Tablelands Explosives.2

Website redesign per the approved build brief ("TABLELANDS EXPLOSIVES.2 — Website Design Refresh and Build Brief").

## Brand direction override

The brief's Design Character section (avoid explosion imagery, avoid overuse of red, restrained
charcoal/amber palette) is **overridden by PMAJ authority**. The canonical brand suite governs instead:
Black `#000000`, Red `#E30613`, Yellow `#FFD100`, Dark Gray `#2B2B2B`; Oswald ExtraBold headings,
Montserrat body, brush-script accent. The bandit-with-lit-bomb mark and starburst submark are the
actual logo assets (`src/assets/brand/`), sourced from the approved brand suite in Drive. Everything
else in the brief (positioning, copy direction, site architecture, content requirements, staged build
sequence, accessibility/performance/SEO requirements) stands as written.

## Stack

React 18 + Vite + Tailwind CSS + React Router. No backend yet.

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Scope of this pass

Brief "Build Stage 1 — Foundation" + "Build Stage 2 — Homepage" only. Every other nav destination
(About Guy, Services detail pages, Industries, Projects, Consulting, Training, Client Portal, Contact,
Request Assessment, Capability Statement, Privacy, Terms) routes to a "next build stage" placeholder
rather than a broken link, so the full nav is clickable and QA-able even though only the homepage is
built out. TE2 Wedge and the training platform are not rebuilt here — the portal/training sections
link out to placeholder routes only, per the brief's "do not rebuild TE2 Wedge... inside the website
project" instruction.

## Verified vs. placeholder content

Contact details (`src/lib/business.js`) — phone, email, ABN, postal address, Guy Heath's name/role —
are carried over from the live site and the approved business-card/compliments-slip artwork, and are
consistent across both sources. Everything the brief says not to invent (years of experience, project
counts, licences, testimonials, case-study outcomes) is left as an explicit placeholder rather than
fabricated. Search the codebase for "TBD" before launch.
