# Claude Code build brief
## Live Social Needs Map — Cardiff prototype (v0.1 → v0.2)

This is a sprint brief for building a deployed prototype of Module 1 of the Community Impact Accelerator. **Read §0 first — it is the v0.2 addendum and supersedes specific v0.1 sections noted below.** Then read the v0.1 brief beneath it; most of it still applies. The acceptance criteria at the bottom are what "done" means.

---

## 0. v0.2 addendum — needs-led redesign (May 2026)

The v0.1 prototype shipped and went to coalition stakeholders. The feedback that drove v0.2 (Dom, 2026-05-25): "the MVP map needs to be needs-led", with first-action user-type selection, simplified filters, deprivation-domain switchable choropleth, employers as first-class opportunity orgs, an Opportunity Snapshot per area, and a bottom panel reframed around emerging gaps and potential workstreams.

### 0.1 What v0.2 changes

| Area | v0.1 (now) | v0.2 (target) |
|---|---|---|
| Entry | Drops straight into dashboard + map + dual filter | Needs-led: persistent chip selector — user type (Community group / Employer) × goal (Deprivation / Organisations / Workstreams) — drives panel emphasis |
| Choropleth | WIMD overall quintile, fixed | Switchable per WIMD 2025 domain (overall + 7 named domains) using existing `data/wimd-cardiff.json` |
| Filters | 6 axes across two columns (flat + framework) | 4 axes, single row: org type, geography (LSOA-click), journey stage, service type |
| Stages | J1–J6 codes in a dropdown | Horizontal explainer strip with the six human-readable stages, chips set the stage filter |
| Barriers | Top-level filter | Tag chips inside `OrgDetailPanel` / `InsightDetailPanel` (no longer filterable) |
| Engagement type | Top-level filter, drives "Often overlooked" pulse | **Removed** from filters and from pin emphasis |
| Org dataset | 32 orgs, 1 employer | 42 orgs (10 employer additions, all real Cardiff businesses; J3–J5 role mappings flagged `provenance: "illustrative"`) |
| New panel | — | Opportunity Snapshot per selected LSOA (labour market, sectors, employers, illustrative vacancies). Falls back to Cardiff-wide when no LSOA selected. |
| Bottom panel | "Possible gaps and opportunities" — 4 authored cards | "Emerging gaps and potential workstreams" — same cards, each gains a `potentialWorkstream` line. The Workstreams chooser path surfaces 2–3 illustrative workstream cards above. |

### 0.2 What §3–§9 of the v0.1 brief no longer applies to

- **§3.4 / §3.5 filter axes** — the FrameworkMapping `engagementType` field stays in the data, but is no longer surfaced as a filter or as pin emphasis. `categoryTags` is the source of the new `serviceType` filter (same values, renamed in UI).
- **§5 UI structure step 5** (the dual-filter panel) — replaced by a single-row simplified filter plus the journey-stage explainer strip described in §0.4 below.
- **§5 UI structure step 8** ("Possible gaps and opportunities") — renamed and reframed per §0.6.
- **§6.2** (dashboard as legend) — the dashboard cards become Cardiff-wide context above the needs-led chooser; pin colour legend lives inline on the map.
- **§6.5 / §6.8** (filter behaviour) — pins still sector-coloured, but framework-filter axis is reduced to `stage` only; flat-filter axis is reduced to `organisationType` and `serviceType` plus the new `geography` (LSOA click).
- **§7** "Out of scope" — Module 2 stays out of scope as a working module. The Workstreams view in v0.2 is a stubbed preview (2–3 illustrative cards), not a working collaboration engine.
- **§9 acceptance criteria** — the criteria listed under v0.1 still pass with v0.2 changes; new v0.2 criteria are added in §0.7 below.

### 0.3 New data shapes

In `src/lib/types.ts`:

- `Provenance = "real" | "illustrative"`, optional on `FrameworkMapping` (absent = real/from xlsx).
- `STAGE_LABELS: Record<Stage, string>` — human names for J1–J6.
- `WimdDomain` + `WIMD_DOMAIN_LABELS` — the 8 choices for the deprivation switcher.
- `Workstream` — id, title, focus, stage, participatingOrgIds[], status, summary, provenance.
- `OpportunitySnapshot` — id, scope ("cardiff" | "lsoa"), lsoa11cd?, areaLabel, labourMarketHeadline, topSectors[], majorEmployerIds[], vacancies[], provenance.

New data files: `data/workstreams.json` (3 entries), `data/opportunity-snapshots.json` (5 entries — Cardiff-wide plus 4 LSOAs in Splott, Ely, Riverside, Adamsdown).

### 0.4 Needs-led chooser — UI pattern

Persistent chip row at the top of the page (above the dashboard). Two groups:

- **I'm a…** [Community group] [Employer]
- **I want to…** [Understand deprivation in this place] [See active organisations] [See workstreams]

Combination drives panel emphasis (not panel hiding — everything stays on the page, but the active path's panel gets prominence and the others recede). URL persists the mode (`?as=employer&goal=deprivation`).

### 0.5 Journey-stage explainer strip

Horizontal strip rendered above the map (or above the org list when the org view is active). Six chips:

`Home & community` · `School` · `Post-16` · `Entry to work` · `In-work progression` · `Re-entry / second chance`

Clicking a chip sets `FilterState.stage` to the corresponding J1–J6. Chip styling shows the active stage. Replaces the v0.1 stage dropdown.

### 0.6 Emerging gaps and potential workstreams

Rename the existing gaps panel heading. Each `Gap` gains an optional `potentialWorkstream` field rendered as "Could become workstream: …" on the card.

When the user is on the Workstreams path, the panel additionally surfaces the 3 cards from `data/workstreams.json` above the gap cards. Each workstream card shows title, stage chip, status, participating-org count, summary, and an `illustrative` badge.

### 0.7 v0.2 acceptance criteria (in addition to v0.1 §9)

- [ ] Needs-led chip selector renders at the top of the page and is persistent
- [ ] Mode is encoded in the URL (`?as=…&goal=…`) and restored on reload
- [ ] WIMD domain switcher above the map cycles through overall + 7 domains and recolours the choropleth
- [ ] Filter panel has 4 axes (org type, geography, journey stage, service type) in a single row
- [ ] Engagement-type filter and "Often overlooked" pulse are removed
- [ ] Journey-stage explainer strip renders with six human-readable chips
- [ ] Barriers appear as tag chips inside org and insight detail panels
- [ ] 10 employer organisations are visible as pins, sector-coloured "Private" or "Public" as appropriate
- [ ] All illustrative cards (employer role mappings on org detail, workstreams, opportunity snapshots) carry a visible `illustrative` badge
- [ ] Opportunity Snapshot panel renders when an LSOA is selected; falls back to Cardiff-wide when none selected
- [ ] Bottom panel heading reads "Emerging gaps and potential workstreams"
- [ ] Footer reads "v0.2 prototype — illustrative data, for discussion only"

---

## 1. What you're building

A single-page web application showing a Live Social Needs Map for Cardiff. It exists to make a proposition pokeable for the Wales social mobility coalition: that a live, shared, place-based picture combining open data, organisational activity and community insight is the right starting point for Phase 2 of their work.

It is not an MVP of the full platform. It is one module, one place, no auth, no backend writes, no admin layer. Modules 2 (Collaboration Engine) and 3 (Impact Ledger) are explicitly out of scope.

### 1.1 The user it serves

A coalition member opens the URL and sees Cardiff. They can see what organisations are active, where, on what themes. They can see the deprivation pattern underneath. They can filter to their area of interest. They can see community insight pinned to specific places. They can imagine submitting their own. They can imagine exporting a snapshot for a meeting.

If they're a funder rather than a coalition member, they see the same thing but read it as evidence: this place has been mapped, the picture is live, decisions could be made on it.

### 1.2 Done means

- Deployed at a public URL, no auth wall
- Loads in under 3 seconds on normal broadband
- Works on a laptop and doesn't break on mobile
- Has a footer line: "v0.1 prototype — illustrative data, for discussion only"

---

## 2. Stack and infrastructure decisions

These are settled. Don't second-guess.

- **Framework:** Next.js (App Router), TypeScript, deployed to Vercel from day one
- **Styling:** Tailwind CSS
- **Map library:** MapLibre GL JS (open source, no API key, no billing)
- **Base map style:** A light, minimal style — Carto Positron or equivalent. The base map should be quiet so the data layers can speak.
- **Boundary data:** ONS Open Geography Portal, LSOA 2021 boundaries (England and Wales), filtered to Cardiff LA. Simplify with mapshaper if file size is heavy.
- **WIMD data:** StatsWales WIMD 2019 ranks by LSOA, joined to the boundaries on LSOA code
- **Org data:** JSON file in the repo. Real coalition data if it has arrived; otherwise placeholder — see section 4.
- **State management:** React local state and URL query params for filter state. No Redux, no Zustand.
- **No database, no API, no auth.** All data is static or client-side.

---

## 3. Data model

The data shape below mirrors the entities specified in §10 of the Community Impact Accelerator tech spec. It's been narrowed to what this prototype actually needs. New fields can be added later; nothing here should be removed.

### 3.1 Place

The prototype has one place: Cardiff. The structure exists so that adding Newport, Bridgend, Caerphilly etc. later is a data change, not a code change.

```ts
type Place = {
  id: string;             // "cardiff"
  name: string;           // "Cardiff"
  geographyType: "local-authority" | "ward" | "lsoa" | "msoa" | "postcode-radius";
  centre: [number, number]; // [lng, lat] — for initial map position
  zoom: number;           // initial zoom
  boundaryGeoJson: string; // path to GeoJSON file
  population: number;
  lastUpdated: string;    // ISO date
};
```

### 3.2 Indicator

The dashboard cards above the map. Six of them for v0.1.

```ts
type Indicator = {
  id: string;
  placeId: string;
  name: string;            // "16–24 unemployment"
  value: number | string;
  unit?: string;           // "%", "yrs", null for raw counts
  context?: string;        // "Wales avg 11.8%"
  source: string;          // "StatsWales", "Public Health Wales"
  asOfDate: string;
};
```

The six indicators for Cardiff v0.1:
1. WIMD rank (LA average)
2. 16–24 unemployment rate
3. NEET 16–18 rate
4. Level 3 attainment age 19
5. Active community organisations (count from the org dataset)
6. Healthy life expectancy

Use real values from StatsWales/Public Health Wales where you can find them in 30 minutes; use placeholder values flagged as "illustrative" if not. Don't go down a research rabbit hole.

### 3.3 LsoaFeature

The choropleth layer underneath the pins.

```ts
type LsoaFeature = {
  lsoa11cd: string;        // ONS code, e.g. "W01001714"
  lsoa11nm: string;        // human name
  wimdRank: number;        // 1 = most deprived, 1909 = least
  wimdQuintile: 1 | 2 | 3 | 4 | 5;
  geometry: GeoJSONPolygon;
};
```

WIMD rank is national across Wales (1909 LSOAs); for the Cardiff view, colour by quintile, not by absolute rank, so the contrast within Cardiff is visible.

### 3.4 Organisation

The pins on the map. ~15–30 for v0.1.

```ts
type Organisation = {
  id: string;
  name: string;
  type: "Charity / VCSE" | "Community group" | "School" | "College / FE"
      | "Local authority" | "Public sector" | "Corporate / employer" | "Funder";
  sector: "VCSE" | "Education" | "Public" | "Private"; // derived from type — see mapping below
  categoryTags: string[];  // domain tags from the Phase 1 data: "Youth", "Education", "Disability", "Employability", "Housing", "Health & wellbeing", etc.
  description: string;     // 1–2 sentences
  geographyServed: string; // free text — "Cardiff-wide", "Splott and Tremorfa", "SE Wales"
  location: [number, number]; // [lng, lat]
  contact?: { website?: string; email?: string; phone?: string };
};
```

**Sector grouping (drives pin colour — see §6.5):**

- **VCSE:** `Charity / VCSE`, `Community group`
- **Education:** `School`, `College / FE`
- **Public:** `Local authority`, `Public sector`
- **Private:** `Corporate / employer`, `Funder`

The 8-way `type` field drives filter granularity and detail-panel labelling. The 4-way `sector` field drives map pin colour, so the categories visible on the map stay distinct at a glance.

Controlled `categoryTags` values (the flat-filter theme axis, drawn from the Phase 1 data's Category column):
`Education`, `Employment`, `Employability`, `Health & wellbeing`, `Disability`, `Housing`, `Youth`, `Poverty`, `Digital inclusion`

Other framework dimensions — stages, barriers, stakeholder groups, engagement types — move to `FrameworkMapping` (see §3.5) rather than living on the organisation.

If the coalition data uses slight variants, retag on import — the filter UI should not become a free-text mess.

### 3.5 FrameworkMapping

The join entity between an organisation and the Wales coalition's J1–J6 × barrier × stakeholder-group framework. The Phase 1 Stakeholder Map xlsx records 961 such mappings across 99 organisations; each row is one mapping.

```ts
type FrameworkMapping = {
  id: string;
  orgId: string;          // FK → Organisation.id
  stage: "J1" | "J2" | "J3" | "J4" | "J5" | "J6";
  barrier: string;
  stakeholderGroup: string;
  engagementType: "Deliverer" | "Involved" | "Informed" | "Funder" | "Often overlooked";
};
```

Stages (from the white paper):

- **J1** — Home & community
- **J2** — School
- **J3** — Post-16 (FE / sixth form / training)
- **J4** — Entry to work
- **J5** — In-work progression
- **J6** — Re-entry / second chance

Engagement types (from the coalition's legend):

- **Deliverer** — directly delivers programme services
- **Involved** — needs to be actively involved in decisions and co-design
- **Informed** — needs to be kept updated; not in the room but aware
- **Funder** — provides or enables financial resource
- **Often overlooked** — absent from most formal maps; critical in real life

An organisation typically has multiple mappings, often with **different engagement types per stage**. The "Often overlooked" tag is per-mapping, not per-organisation — YMCA may be "Deliverer" in J6 and "Often overlooked" in J4. The org detail panel must surface this footprint as the coalition's frame on the org.

For v0.1, hydrate from the Phase 1 stakeholder map (Cardiff-relevant subset, ~32 organisations and ~150 mappings).

### 3.6 CommunityInsight

```ts
type CommunityInsight = {
  id: string;
  placeId: string;
  location?: [number, number]; // optional — some insights are place-wide
  theme: string;
  populationGroup: string;
  text: string;             // the observation, 1–3 sentences
  source: string;           // "Coalition partner, Apr 2026"
  visibility: "public" | "coalition" | "admin";
  status: "approved" | "pending"; // v0.1 shows approved only
};
```

For v0.1, hardcode 4–6 insights drawn from the white paper's findings. Examples to seed with:

- Splott / J3: "Buses out of Splott stop at 18:00 so apprentices doing late shifts cannot get home. Two have dropped out this term."
- Ely / Trust: "Families in Ely engage with the community partnership but not statutory services. Trust is the blocker, not awareness."
- City centre / Progression: "Plenty of entry-level employability programmes, very few that support the first six months in work."
- Riverside / Language: "ESOL provision is full; refugees wait 4+ months for a place."

### 3.7 Gap

Surfaced in a panel below the map. v0.1 generates these from the data using simple heuristics — no need for AI.

```ts
type Gap = {
  id: string;
  title: string;            // 5–10 words
  body: string;             // 1–2 sentences with concrete numbers
  basis: "indicator" | "org-density" | "insight" | "filter-derived";
};
```

Example gaps to ship with:
- High youth unemployment + few employability orgs in a sub-area
- Multiple orgs, no shared referral pathway (from insight data)
- City centre vs suburban access imbalance (from org location distribution)
- Corporate offers misaligned to insight-flagged needs

For v0.1, these can be authored copy. v0.2 would compute them dynamically.

---

## 4. Coalition data — Phase 1 stakeholder map

The Phase 1 Stakeholder Map xlsx provides 99 organisations × 961 framework mappings across J1–J6. The Cardiff-relevant subset has been extracted to `data/organisations.json` (§3.4 schema) and `data/framework-mappings.json` (§3.5 schema). Use these as the seed dataset.

Provenance: `FrameworkMapping` rows come directly from the xlsx. Org-level fields `type`, `sector`, `categoryTags`, `description`, `geographyServed`, `location` and `contact` come from manual augmentation — the source xlsx does not include geography or descriptions.

When the coalition data refreshes, swap the JSON files. The component code should not change.

---

## 5. UI structure

One page. Vertical scroll. Sections in this order:

1. **Header**: title, subtitle, prototype tag
2. **Place selector row**: postcode/ward/LA search input (UI only — single-place v0.1, search just sets the same Cardiff view), geography-type dropdown, search button. The pattern needs to be visible even if it's not functional.
3. **Place identity strip**: place name, geography type, population, last updated date
4. **Place dashboard**: 6-card grid of indicators
5. **Filter panel**: two scopes that compose with AND logic.
   - **Flat filters** (operate on `Organisation`): category tag, organisation type, sector.
   - **Framework filters** (operate on `FrameworkMapping`): stage (J1–J6), barrier, engagement type.

   All dropdowns. "Clear all" button. Live count: "Showing X of Y mapped organisations". An organisation is visible if at least one of its framework mappings matches the framework filters AND its flat fields match the flat filters.
6. **Map** (the centrepiece — see section 6)
7. **Org/insight detail panel**: appears below the map when something is clicked. Inline, not a modal.
8. **Possible gaps and opportunities**: 2–4 cards in a grid
9. **Community intelligence**: list of insights as cards, each clickable to detail. "Add insight" button reveals a form.
10. **Export and share**: 5 buttons matching tech spec §6.2 Step 6 — Place snapshot, Theme insight note, Map export, Funder briefing, Working group pack. v0.1 buttons can stub: clicking shows a "coming in Phase 2" toast, except Place snapshot which should generate a basic PDF or PNG of the dashboard if achievable in time.
11. **Footer**: prototype disclaimer line

---

## 6. The map — design principles

This is the hardest single component and the one most worth getting right. The Tableau "10 ways to add value to dashboards with maps" paper informs the principles below; the relevant tips are flagged.

### 6.1 Context is key (Tableau tip 1)

The base map should be quiet. Carto Positron, light grey roads, no labels for shops or POIs, just enough street pattern that a Cardiff resident recognises where they are. The data layers — WIMD overlay and pins — are what should pop.

### 6.2 Use the dashboard as the legend (Tableau tip 3)

The pin colour legend on the map itself should be minimal. The filter panel above the map already shows organisation types — use that as the colour key. A small inline legend on the map can show pin-colour-to-sector mapping in subtle form, but don't duplicate what the filter already communicates.

### 6.3 Map as filter (Tableau tip 4)

Clicking an LSOA polygon should:
- Highlight that LSOA on the map
- Filter the org list to orgs with location inside that LSOA (or geographyServed referencing it)
- Update the indicator cards to LSOA-level values where available, otherwise show "LA-level data only"
- Show a "Clear LSOA selection" affordance

This is the move that turns the map from a chart into a navigation device. It's the difference between this prototype and a static screenshot.

### 6.4 Highlighting actions (Tableau tip 5)

- Hover an org in the insights or org list → that pin lifts (larger radius, stronger stroke)
- Hover a pin on the map → the corresponding list item highlights
- Filter changes animate (pins fade in/out smoothly, not jump cuts)

These connections make the dashboard feel like one thing rather than several charts in a row.

### 6.5 Colour for data, not decoration (Tableau tip 6)

- WIMD overlay: a single sequential ramp (light to dark red, or whatever Tailwind palette is closest). Five quintile steps, not a continuous gradient.
- Pin colours: encode `sector` (the 4-way grouping defined in §3.4 — VCSE, Education, Public, Private). Use a categorical palette of 4 distinct hues, same colour family across legend, filter UI and pins. Avoid colouring by the 8-way `type` field — at map scale 8 hues become indistinguishable.
- Community insight pins: a distinct accent colour (warm amber) that doesn't compete with sector pins.
- Don't let MapLibre's defaults override your colour decisions.

### 6.6 Pan and zoom (Tableau tip 10)

Allow pan and zoom — Cardiff is small enough that LSOA-level detail matters. But set a max bounds so the user can't pan to Aberystwyth, and a min/max zoom so they can't zoom out to space or in to a single building.

### 6.7 Pin behaviour

Two layers: WIMD choropleth at the bottom, organisation pins on top. Community insight pins on a third layer above orgs (smaller, distinct).

Pins must have a transparent hit-target larger than the visible pin (radius ~14 vs visible 6) to make hover stable and clicking forgiving on touch devices. Visible pin should have `pointer-events: none` so the hit target handles all interaction. This is the fix for the flicker bug seen in the Claude artefact prototype.

When organisations cluster, use MapLibre's clustering at zoom ≤ 11; show individual pins at zoom ≥ 12. Cluster colour should be neutral, not sector-coloured (sector becomes meaningful only when individuals are visible).

### 6.8 What the map must do

- Render Cardiff LSOA boundaries with WIMD quintile colouring
- Render organisation pins, sector-coloured, filterable by both flat (category/type/sector) and framework (stage/barrier/engagement type) axes — see §5
- Render community insight pins
- Click LSOA → select and filter
- Click org pin → org detail panel opens below map, showing core profile plus the org's framework footprint (all stages it touches, barriers addressed, engagement type per mapping)
- Click insight pin → insight detail panel opens below map
- Hover any pin → highlight + show org name in tooltip
- Pan and zoom within Cardiff bounds, with sensible min/max zoom

### 6.9 What the map must not do

- No 3D buildings, no satellite imagery, no terrain
- No animation beyond filter transitions
- No infinite zoom, no global view, no jumping outside Cardiff
- No POI labels, no traffic, no transit overlay (for v0.1)

---

## 7. Out of scope for v0.1 — be ruthless

Cut these without asking:

- Authentication, accounts, roles, permissions
- Multiple places (Cardiff only — even if the search UI suggests otherwise)
- Module 2 (Collaboration Engine): no workstreams, no tasks, no calendar
- Module 3 (Impact Ledger): no activity logging, no outcome tracking
- Admin console, organisation approval, data upload UI, evidence review queue
- Real export generation beyond a basic place-snapshot PDF if achievable
- Real org profile pages (the "View profile" button can route nowhere or to a placeholder)
- "Add to workstream" / "Contact" actions on org cards — buttons render, do nothing
- Data write-back: the insight form pretends to submit; there is no admin queue
- Multi-user collaboration features
- Mobile-optimised polish beyond "doesn't break"
- Accessibility beyond "screen readers don't fall over and keyboard navigation works on the main controls"
- Analytics, error monitoring, tests beyond manual click-through

---

## 8. Sequence

Build in this order. Don't skip ahead.

1. **Scaffold and deploy.** Next.js + TypeScript + Tailwind, deployed to Vercel with a placeholder page. Deploy from commit one. (~1 hour)
2. **Map core.** MapLibre with Carto Positron, Cardiff centre and zoom, LSOA boundaries layer, WIMD choropleth working. By the end of this step the map should look like Cardiff with deprivation visible. (Half a day — this is the highest-risk step)
3. **Pins and filters.** Organisation pins with sector colour, filter UI wired to pin visibility, hit targets right (no flicker), basic hover and click. Org detail panel renders below map. (Half a day)
4. **Dashboard, gaps, insights, exports.** Six indicator cards above map. Possible gaps panel. Community insight pins, list, click-to-detail, "add insight" form. Export buttons (mostly stubbed). (Half a day)
5. **Polish pass.** Spacing, typography, colour consistency, loading states, the place-search row, the footer disclaimer. Test on a phone; fix anything broken. (Couple of hours)

If time runs short, cut in this order: export buttons → gaps panel → insight form (keep insights as static list) → map-as-filter LSOA selection. The irreducible core is map + filters + dashboard + org detail.

---

## 9. Acceptance criteria

The prototype is done when all of these pass:

- [ ] Deployed at a public URL with no auth wall
- [ ] Page loads in under 3 seconds on normal broadband
- [ ] Map shows Cardiff with recognisable LSOA boundaries
- [ ] WIMD overlay is visible and reads as a deprivation pattern
- [ ] All flat filters (category tag, organisation type, sector) change which pins are visible
- [ ] All framework filters (stage, barrier, engagement type) change which pins are visible
- [ ] Org detail panel shows the org's framework footprint (stages, barriers, engagement types)
- [ ] "Showing X of Y" count updates as filters change
- [ ] Clicking an org pin opens a detail panel with name, sector, themes, population, activities, description
- [ ] Clicking an insight pin opens a detail panel with the quoted text
- [ ] Pin hover does not flicker
- [ ] Six indicator cards render with values, units, context, source
- [ ] At least three "possible gap" cards render with content
- [ ] Insight form opens, closes, and shows a "submitted for review" state on submit
- [ ] Export buttons render; at least the place snapshot generates *something* (PDF or PNG) — others can stub gracefully
- [ ] Footer line "v0.1 prototype — illustrative data, for discussion only" is present
- [ ] On a phone screen, the page is readable and the map is usable

---

## 10. Things this prototype does not answer

State these in a short README.md alongside the deployed app, so a coalition member opening the URL knows what they're looking at:

- This is not a working tool, it's a proposition you can click on
- The data is illustrative unless otherwise tagged
- The platform itself would be a much bigger build — this shows one module of three
- The questions worth asking are about the proposition, not about the prototype

---

## 11. One-line brief for orientation

Build a deployed, clickable Cardiff Live Social Needs Map showing real LSOA-level WIMD, organisation pins with composable flat (category/type/sector) and framework (stage/barrier/engagement type) filtering, an organisation detail panel that surfaces the org's framework footprint, community insight pins, possible-gaps panel, an insight submission form, and export-button stubs — using MapLibre with a quiet base map, sector-coloured pins on a hit-target pattern that doesn't flicker, and the dashboard itself acting as the legend and filter for the map.
