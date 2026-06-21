# CLAUDE.md — orientation for a fresh agent session

You are picking up work on the **Cardiff Live Social Needs Map**, a prototype of Module 1 of OAHA's Community Impact Accelerator. **v0.2 redesign is in progress** (needs-led entry, simplified filters, deprivation domain switcher, employer organisations, Opportunity Snapshot, workstreams preview). This file is the first thing to read. It gets you oriented in two minutes.

---

## What this project is

A deployed, clickable Next.js app showing community organisations, deprivation and lived-experience insight across Cardiff. It exists to make a proposition pokeable for the Wales social mobility coalition: that *a live, shared, place-based picture combining open data, organisational activity and community insight* is the right starting point for Phase 2 of their work, and the right wedge for a wider place-based platform.

It is one module of three that the wider Community Impact Accelerator vision proposes. Only Module 1 (the map) is in scope for v0.1. Modules 2 (Collaboration Engine) and 3 (Impact Ledger) are sketches in the spec — not in this repo.

The work is **not Stay Nimble**. It is for OAHA (a partner organisation Dom is helping).

## Where to look first

| File | What it is |
|---|---|
| `BUILD_BRIEF.md` | The build spec. **§0 is the v0.2 addendum — read it first; it supersedes the noted v0.1 sections below.** §3 has the data model, §5 the page structure, §6 the map behaviour, §8 the build sequence, §9 the acceptance criteria. |
| `README.md` | The public-facing prototype README, written for coalition members opening the URL. Sets framing and the five questions worth raising. Don't edit casually — the framing is deliberate. |
| `data/` | All seed JSON. Read `data/organisations.json` and `data/framework-mappings.json` for the org dataset (42 orgs, 340 mappings). `data/workstreams.json` and `data/opportunity-snapshots.json` are v0.2 illustrative additions. |
| `src/lib/types.ts` | Canonical TypeScript types — Organisation, FrameworkMapping (with optional `provenance: "illustrative"`), Workstream, OpportunitySnapshot, plus `STAGE_LABELS` and `WIMD_DOMAIN_LABELS`. |
| `src/lib/filters.ts` | Filter predicate logic. **v0.2 simplification pending in Phase 2** — currently still the v0.1 dual-filter shape. |

The source documents the work was built from live outside the repo, at `/Users/Dom/Oaha/` (note: the directory name contains a control character — match it with a shell glob like `/Users/Dom/?Oaha/` if you need to inspect):

- `Accelerating_Social_Mobility_in_Wales_White_Paper_v2.docx` — context for the work
- `Community Impact Accelerator Tech Spec V0 1.docx` — the original (much longer) ambition that BUILD_BRIEF.md is a focused subset of
- `Wales Stakeholder Map With Organizations_12th May 2026.xlsx` — the Phase 1 data
- `wimd-2025-*.ods` — the deprivation data
- `Entrepreneur statistics.csv` — Companies House extract, **not used in v0.1** (parked for Phase 2)

## Current state (May 2026)

- **v0.2 redesign in progress.** Phase 1 (data prep + types) complete; Phases 2–8 pending. See BUILD_BRIEF.md §0 for spec.
- v0.1 prototype structurally complete; production build clean on `npm run build`.
- Deployed via Vercel (linked to this GitHub repo; each push → preview URL).
- **42 Cardiff-relevant organisations** (32 from Phase 1 stakeholder map + 10 illustrative employer additions in v0.2) with **340 framework mappings** (316 real + 24 illustrative).
- 218 Cardiff LSOAs with WIMD 2025 ranks + quintiles + domain ranks (real, from StatsWales).
- 6 indicators, 4 gap cards, 5 community insights — all seeded.
- **v0.2 adds** (Phase 1 done): 3 illustrative workstreams (`data/workstreams.json`), 5 illustrative opportunity snapshots (`data/opportunity-snapshots.json`).

## Locked decisions — don't relitigate without explicit conversation

1. **Schema: `Organisation` and `FrameworkMapping` are separate entities.** An org has multiple mappings (often with different engagement types per stage). Do not collapse these into per-org array fields. See BUILD_BRIEF.md §3.4 and §3.5.
2. **Sector palette (4-way, not 8-way):** `emerald-600` VCSE, `blue-600` Education, `amber-600` Public, `rose-600` Private. Defined as `SECTOR_COLOURS` in `src/lib/types.ts` and Tailwind tokens in `tailwind.config.ts`. Same hex flows through legend → filter UI → pins. Sector still drives pin colour in v0.2 even though it's no longer a filter axis.
3. **The place selector is intentionally absent.** A search input that does nothing was rejected. v0.1/v0.2 is implicitly Cardiff. A `PlaceIdentityStrip` names the place; that is enough.
4. **No auth, no backend, no admin queue.** All data is static. The "Add insight" form is UI-only. The export buttons are stubs. Stay ruthless about this — these decisions are in BUILD_BRIEF.md §7.
5. **Module 2 (workstreams) stays out of scope as a working module.** The v0.2 workstreams view shows 2–3 illustrative stubs only — no creation, no editing, no scheduling. Same for Module 3.
6. **Illustrative-data convention:** new authored data carries an `illustrative` flag (on `FrameworkMapping.provenance`, `Workstream.provenance`, `OpportunitySnapshot.provenance`) and renders with a visible badge in the UI. Don't drop or hide the badge.

### Unlocked from v0.1 (May 2026)

The following v0.1 locked decisions were retired with explicit Dom approval to enable v0.2:

- ~~Dual filter (side-by-side flat + framework columns)~~ → single, simplified filter row (org type, geography, journey stage, service type).
- ~~"Often overlooked" pin emphasis (pulsing ring)~~ → engagement type removed as a filter, pulse logic deleted.
- ~~Dashboard-as-legend~~ → dashboard cards become Cardiff-wide context above the needs-led mode chooser.

## Outstanding / known-illustrative

- Four of the six dashboard indicators are flagged `illustrative` in the data file (16–24 unemployment, NEET, Level 3 attainment, healthy life expectancy). Real values from StatsWales / ONS / Public Health Wales would replace them in v0.3.
- The 10 v0.2 employer additions are real Cardiff businesses with real HQ locations, but their J3/J4/J5 framework role mappings are inferred from public knowledge — all 24 new mappings carry `provenance: "illustrative"`.
- Workstreams (3) and opportunity snapshots (5) are wholly authored — every UI card must carry an `illustrative` badge.
- Gap cards are authored prose, not computed. v0.3 would compute them from filter-derived views.
- No browser-side QA has been done by the agent that built it. Worth running `npm run dev` and clicking everything before claiming "done".

## How to run / deploy

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build (catches type and bundling errors)
```

Deploy: pushed to `main` → Vercel auto-deploys. Framework is pinned to Next.js in `vercel.json`.

## Conventions

- **Imports**: `@/*` → `src/*`, `@data/*` → `data/*` (tsconfig paths).
- **Components**: client components are marked `"use client"` at the top. Server components stay server by default. The map is unavoidably client (MapLibre needs `window`).
- **Map library**: MapLibre GL JS, with the public Carto Positron base map (no API key). Don't switch to Mapbox without discussion — the no-key, no-billing constraint was deliberate (§2).
- **JSON imports**: GeoJSON is imported as `.json` (renamed from `.geojson`) so TypeScript's `resolveJsonModule` picks it up.
- **Sector colours**: import from `@/lib/types`. Do not re-define in components.

## What this prototype is *not*

If a user asks you to add any of the following, push back first — they're explicitly out of scope for v0.1 (BUILD_BRIEF.md §7):

- Authentication, accounts, roles, permissions
- A second place (Newport, Bridgend, etc.) — the data model supports it but v0.1 is Cardiff-only
- Module 2 (workstreams, tasks, calendars) or Module 3 (activity logging, outcome tracking)
- Real export generation
- An admin queue for insight submissions
- AI-anything (suggestions, summaries, draft narratives)
- Mobile-optimised polish beyond "doesn't break"

These all belong in a v0.2+ conversation, not in a quick edit.
