# Handover — Pax estate, TE2 build, hosting strategy

**Date:** 2026-07-31
**Thread being closed:** TE2 intranet build + estate hosting strategy
**Written for:** whoever picks this up next, human or agent. Assume no memory of the thread.

---

## 1. Read this first

Two decisions in this estate have now been reversed *after* an agent quietly rebuilt on top
of the stale version. Before acting on anything below, check it is still current. In
particular: **Vercel was deprecated once, came back because a repo file still told agents to
use it, and is being deprecated again.** Section 6 explains how that happened. Do not let it
happen a third time.

---

## 2. Current strategy (as at 2026-07-31)

`pax_node_2` is up and running on Vultr. The estate is two nodes.

| Node | Carries |
|---|---|
| `pax_node_1` | Phalanx Prime — surfaces not suited or aligned to PD |
| `pax_node_2` | Phalanx Digital (PD) — front-facing for apps and digital builds |

**PD absorbs the TE2 and Freelance Administration builds.** Both land on `pax_node_2`.

A **persistence engine** has been built and will be wired to both nodes. `pax_node_1` is
**master**; `pax_node_2` achieves state through a feed from `_1`.

> *Parse note:* the source phrasing was "phalanx digital ... front facing for apps/digital
> builds outside phalanx prime.digital which will host the surfaces not suited or aligned to
> pd." This is recorded above as two entities — Phalanx Digital and Phalanx Prime — with PD
> on `_2`. If `.digital` is a domain rather than part of an entity name, correct this section.

### What this supersedes

The prior session had agreed a **different** two-instance split: TE2 alone on one instance
sized for its compliance mass, with Freelance Admin and smaller jobs tethered on the other.
That is **no longer the plan.** TE2 and FA now co-reside on `_2` under PD.

Consequence to be aware of, not an objection: TE2 carries a **7-year retention** obligation
on training and shot records, and its storage curve grows continuously by design (evidence
capture is a methodology hardrail, not a usage side effect). That archive now shares an
instance with FA. Sizing and storage decoupling (section 5) matter more under this shape,
not less.

---

## 3. Repo and PR state — verified 2026-07-31

Nothing is in flight. Both PRs are open drafts, mergeable, no CI (neither repo has any
GitHub Actions workflows), no review or issue comments.

| | `shaneheath-cmyk/te2` #2 | `shaneheath-cmyk/exos` #2 |
|---|---|---|
| Branch | `intranet-systems-hub` | `claude/tes-build-fasble-overload-eskczm` |
| Base | `stage-1-2-foundation-homepage` @ `edbbb77` | `main` @ `10e4d3f` |
| Head | `92870d0` (4 commits) | `cb01b05` (5 commits) |
| State | open, draft, clean | open, draft, clean |

**te2 #2** — staff intranet at `/intranet`. Six tiles from one registry in `src/lib/apps.js`.
**exos #2** — comic maker with cartoon booth, plus a revert of the EXOS sidebar button.
Untouched this session; listed only so it isn't forgotten.

### Committed this session (te2, `e8a0d60`)

- Recorded the intended `te2.website` / `te2.app` hosting split as a `home` field per system.
  **Documentation only — nothing reads it.**
- Added **SSOT** and **Library** to the registry with `url: null`, so they render through the
  existing link-pending path (badged tile, disabled sidebar entry) rather than as guessed links.
- Deliberately **did not** repoint any live link. See section 4.

---

## 4. Domains

Both registered at VentraIP, acquired 2026-07-31. Verified resolving to `103.42.108.46` —
the VentraIP parking page. Neither points at anything real yet.

| Host | State |
|---|---|
| `te2.website` | parked, no TLS |
| `te2.app` | parked, TLS handshake fails |

**`.app` is HSTS-preloaded at the TLD level.** Chrome will never permit plain HTTP on it. So
a cert failure on any `te2.app` hostname is a total outage with no fallback — not degradation.
`curl` will happily show you the parking page over HTTP and mislead you; browsers won't.

The intranet tiles therefore still point at the working `base44.app` addresses. Switching any
system to its real hostname is a one-line `url` change in `src/lib/apps.js` once that hostname
is actually serving with a valid cert.

**A WBS for the DNS cutover was drafted in-thread and is not persisted.** It will need
rewriting anyway — it targeted Vercel, which is being retired. Key ordering constraint worth
keeping: **stand the domain up in the hosting platform first**, because that is what emits the
exact record targets and any verification tokens. Writing DNS records before that means guessing.

---

## 5. Open items

Ordered by what blocks what.

1. **`forge.phalanxprime.com.au` has no working TLS.** Serves over HTTP, fails HTTPS outright.
   This is the live counterexample sitting on your own infrastructure, and it gates moving any
   `.app` hostname onto self-hosted infra. Caddy issues and renews Let's Encrypt certs with
   effectively zero config — prove the pattern here first.
2. **Persistence engine — direction of flow is unpinned.** `_1` is master, `_2` is fed from `_1`.
   But TE2 and FA builds live on `_2`, which is where their records will be *written*. For a
   7-year retention obligation the system of record must be unambiguous. Either the feed is
   bidirectional for record data, or `_2` holds a working copy and `_1` is the archive of
   record. **Resolve before any client data lands.**
3. **Vultr Sydney storage — unverified.** Confirm block storage exists in-region, and whether
   object storage exists there at all (object storage regions are a shorter list than compute).
   If the only object storage is offshore, archiving to it breaks the residency position.
4. **Base44 is currently the system of record for compliance data.** Shot records and job
   intake live in Wedge; competency and induction records live in BlastMaster Training. Owner
   has confirmed this was a **builder default, not a decision**, and that records **should not
   be Base44-datastore-dependent**. Likely shape: Base44 stays as workflow/UI layer, system of
   record moves to TE2's own store with scheduled archival. This is a build, not a config change.
5. **SSOT and Library are live with placeholder copy I invented.** Names, blurbs and details in
   `src/lib/apps.js` are guesses. Correct them alongside the real addresses.
6. **Vercel retirement** — see section 6.
7. **`carriapp.au`** — where it points was never resolved.

---

## 6. The Vercel trap (read before touching hosting)

Vercel was deprecated once. It came back because **`HANDOVER.md` in the te2 repo carries a
`## Preview` section presenting Vercel as the current preview target**, with no note that it
was retired. That file opens with "Read this first if you are a new Claude session picking up
this project." Every new agent read it and treated Vercel as live.

I then made it worse: I committed `vercel.json` (new infrastructure for a dead platform),
wrote a PR section framing deployment as a Vercel decision, and drafted a WBS with Vercel as
a step. Three artifacts now carry a reversed decision.

**The mechanism, stated plainly: the deprecation lived in conversation; the instruction to use
it lived in the repo. The repo wins every time.** Any decision that isn't written where agents
read will be silently reversed by the next one.

### Cleanup

1. ~~**`HANDOVER.md`** — replace the `## Preview` section.~~ **DONE** in `92870d0`. The
   section is now `## Hosting`, opening with "Vercel is DEPRECATED for this project. Do not
   reintroduce it." and naming `pax_node_2` as the target. This is the change that stops the loop.
2. **`vercel.json`** — still present. Three lines, inert off-Vercel. Delete once the node
   config replaces it, so nothing in the tree implies Vercel.
3. **te2 #2 PR body** — still carries a "Deployment — still needs a decision" section framed
   entirely around Vercel git links and deployment protection. Strip it.
4. **WBS** — rewrite against `pax_node_2`.

### Why Vercel loses on the merits

Verified against the branch: the site is a **pure static Vite SPA**. No `api/`, no serverless
functions, no middleware, no SSR. The entire platform dependency is a SPA fallback rewrite —
one `try_files` line in nginx or Caddy. Vercel does nothing here that a VPS can't.

It also failed this project three times: no git link so pushes never deploy; deployment
protection blocked owner review (the owner was sent a self-contained artifact instead of a URL);
and production still predates the branch, so attaching a domain would have published the stale
site. And it cannot host the stateful workloads at all.

Auto-cert was raised as the factor most likely to keep it. It isn't decisive — Caddy matches it.
The genuine argument was never Vercel's capability, it was item 1 in section 5.

---

## 7. Facts worth not rediscovering

- **Base44 slugs are not derivable from app names.** "BlastForge Pro" published as
  `blast-forge-flow`; the Wedge app carries its app id's tail. Copy from the Base44 dashboard,
  never regenerate. App IDs: Wedge `6a0ea28835051bd5e029fba6`, BlastForge
  `6a545dc148ad5cb2786f2be6`, Training `6a3e42f8c6d15fbbeccfda15`.
- **Base44 attaches one custom domain per app.** Two apps cannot share one bare domain as paths.
- **Vultr instance resize is one-way** — plans go up, not down, because the disk can't shrink.
  Avoid this driving instance count: size compute for concurrency, put archival growth on
  separate resizable block or object storage.
- **Residency is not sovereignty.** Vultr being a US entity means US legal process can
  potentially reach data regardless of region. Sydney gives residency, not sovereignty. Fine,
  probably — but record it as a decision rather than let a client's lawyer find it.
- **TE2 is a client of Phalanx Prime**, not an internal entity. Retention obligation and
  archive ownership sit accordingly.
- The te2 repo's own rules of engagement state EXOS is a **separate project**, not to be merged
  or linked with the TE2 build.

---

## 8. State of play

- Nothing is running. No scheduled check-ins, no watches armed, no background work.
- Both PRs are pushed and safe at the SHAs in section 3.
- This document supersedes the decision record requested earlier for `HANDOVER.md` and Drive.
  It is committed to the te2 repo as `HANDOVER-ESTATE-2026-07-31.md` (`92870d0`) and filed in
  Drive under `_Agent_Group_Comms`.

### Where things are written down

| Location | Scope |
|---|---|
| `te2/HANDOVER.md`, `## Hosting` | te2 repo — the file every new session reads first |
| `te2/HANDOVER-ESTATE-2026-07-31.md` | this document, in-repo |
| Drive → `_Agent_Group_Comms` | this document, estate-level |

The repo-scoped file alone is what allowed the last reversal to slip, since it only covers one
build. If a decision spans the estate, it needs to live somewhere wider than a single repo —
that is the whole reason this document exists in three places.
