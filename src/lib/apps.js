// Systems reachable from the TE2 staff intranet.
//
// `url: null` means the live address is not confirmed yet. Per the build brief's
// "do not invent" rule these are NOT guessed — a tile with no URL renders as
// "link pending" instead of a dead link. Base44 apps publish to
// https://<app>.base44.app once deployed; neither blast app answered on that
// pattern at the time of writing, so both are awaiting their published address.
//
// To switch a tile on, set its `url`. Nothing else needs changing.
export const SYSTEMS = [
  {
    key: 'wedge',
    name: 'TE2 Wedge',
    blurb: 'Job intake, scheduling and shot records.',
    detail: 'The operational core — project intake through to completion records.',
    external: true,
    url: null,
    base44AppId: '6a0ea28835051bd5e029fba6',
  },
  {
    key: 'blastforge',
    name: 'BlastForge Pro',
    blurb: 'Blast design and modelling.',
    detail: 'Design, model and document shots before they reach the field.',
    external: true,
    url: null,
    base44AppId: '6a545dc148ad5cb2786f2be6',
  },
  {
    key: 'training',
    name: 'BlastMaster Training',
    blurb: 'Awareness, induction and CPD delivery.',
    detail: 'Course delivery and training records for contractors and client teams.',
    external: true,
    url: null,
    base44AppId: '6a3e42f8c6d15fbbeccfda15',
  },
  {
    key: 'portal',
    name: 'Client Portal',
    blurb: 'Controlled client access to their project.',
    detail: 'Drawings, proposals, variations and completion records for approved clients.',
    external: false,
    url: '/portal',
  },
]

export const INTRANET_PATH = '/intranet'
