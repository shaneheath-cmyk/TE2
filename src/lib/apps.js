// Systems reachable from the TE2 staff intranet.
//
// Addresses are the published Base44 app URLs, supplied by the owner and each
// confirmed returning 200. Note the slugs Base44 assigned bear little relation to
// the app names ("BlastForge Pro" published as blast-forge-flow), so they are not
// derivable — do not regenerate them, copy them from the Base44 dashboard.
//
// `url: null` marks an address that is not confirmed yet: that tile renders a
// "link pending" badge instead of a dead link, per the brief's "do not invent"
// rule. To switch such a tile on, set its `url`. Nothing else needs changing.
//
// Intended hosting split (owner's decision, not yet in effect):
//   te2.website — this site, the intranet, BlastForge Pro, the staff/client
//                 portal, and the SSOT and Library annexes below.
//   te2.app     — TE2 Wedge and BlastMaster Training.
// Both domains are registered but still resolve to the VentraIP parking page
// (103.42.108.46), and te2.app has no working TLS, so the live links below stay
// on base44.app until the DNS is cut over. `home` records where each system is
// headed; it is documentation only and nothing reads it. When a custom domain is
// attached in Base44 and serving, replace that system's `url` — one line each.
export const SYSTEMS = [
  {
    key: 'wedge',
    name: 'TE2 Wedge',
    blurb: 'Job intake, scheduling and shot records.',
    detail: 'The operational core — project intake through to completion records.',
    external: true,
    // slug carries the app id's tail (e029fba6), matching base44AppId below
    url: 'https://wedge-copy-e029fba6.base44.app',
    base44AppId: '6a0ea28835051bd5e029fba6',
    home: 'te2.app',
  },
  {
    key: 'blastforge',
    name: 'BlastForge Pro',
    blurb: 'Blast design and modelling.',
    detail: 'Design, model and document shots before they reach the field.',
    external: true,
    url: 'https://blast-forge-flow.base44.app',
    base44AppId: '6a545dc148ad5cb2786f2be6',
    home: 'te2.website',
  },
  {
    key: 'training',
    name: 'BlastMaster Training',
    blurb: 'Awareness, induction and CPD delivery.',
    detail: 'Course delivery and training records for contractors and client teams.',
    external: true,
    url: 'https://blast-master-sync.base44.app',
    base44AppId: '6a3e42f8c6d15fbbeccfda15',
    home: 'te2.app',
  },
  {
    key: 'portal',
    name: 'Client Portal',
    blurb: 'Controlled client access to their project.',
    detail: 'Drawings, proposals, variations and completion records for approved clients.',
    external: false,
    url: '/portal',
    home: 'te2.website',
  },
  // Annexes. Both belong on the intranet per the owner; neither has a confirmed
  // address yet, so both render as "link pending" rather than as a guessed link.
  // The names and copy here are placeholders — correct them alongside the url.
  {
    key: 'ssot',
    name: 'SSOT',
    blurb: 'Single source of truth for governance records.',
    detail: 'Authoritative reference the other systems are reconciled against.',
    external: true,
    url: null,
    home: 'te2.website',
  },
  {
    key: 'library',
    name: 'Library',
    blurb: 'Standards, procedures and reference documents.',
    detail: 'Controlled documents staff work from, held in one place.',
    external: true,
    url: null,
    home: 'te2.website',
  },
]

export const INTRANET_PATH = '/intranet'
