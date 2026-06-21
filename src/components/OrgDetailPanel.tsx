"use client";

import { useMemo, useState } from "react";
import type { FrameworkMapping, Organisation } from "@/lib/types";
import { SECTOR_COLOURS } from "@/lib/types";

type Props = {
  org: Organisation;
  mappings: FrameworkMapping[];
  onClose: () => void;
};

const STAGE_TITLES: Record<string, string> = {
  J1: "J1 — Home & community",
  J2: "J2 — School",
  J3: "J3 — Post-16 (FE / sixth form / training)",
  J4: "J4 — Entry to work",
  J5: "J5 — In-work progression",
  J6: "J6 — Re-entry / second chance",
  "J1-J6": "Spans the whole journey",
};

const ENGAGEMENT_BADGE: Record<string, string> = {
  Deliverer: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  Involved: "bg-blue-100 text-blue-800 ring-blue-200",
  Informed: "bg-slate-100 text-slate-700 ring-slate-200",
  Funder: "bg-amber-100 text-amber-800 ring-amber-200",
  "Often overlooked": "bg-rose-100 text-rose-800 ring-rose-200",
};

export function OrgDetailPanel({ org, mappings, onClose }: Props) {
  const { stages, byStage } = useMemo(() => {
    const m = new Map<string, FrameworkMapping[]>();
    for (const map of mappings) {
      const key = map.stage || "—";
      const list = m.get(key) ?? [];
      list.push(map);
      m.set(key, list);
    }
    return { stages: Array.from(m.keys()).sort(), byStage: m };
  }, [mappings]);

  // v0.2: barriers are no longer a filter axis. Surface them as a flat chip
  // set at the top of the profile so they read as profile tags, not filters.
  const uniqueBarriers = useMemo(() => {
    const s = new Set<string>();
    for (const m of mappings) if (m.barrier) s.add(m.barrier);
    return Array.from(s).sort();
  }, [mappings]);

  // v0.2: any mapping for this org tagged "illustrative" → show a single
  // badge near the header so coalition viewers know the role is inferred.
  const hasIllustrativeMapping = useMemo(
    () => mappings.some((m) => m.provenance === "illustrative"),
    [mappings]
  );

  // First stage expanded by default for friendliness; rest collapsed.
  const [openStages, setOpenStages] = useState<Set<string>>(
    () => new Set(stages.slice(0, 1))
  );
  const toggleStage = (s: string) => {
    setOpenStages((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  const sectorColour = SECTOR_COLOURS[org.sector];

  return (
    <div className="px-5 py-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-full ring-2 ring-white"
              style={{ background: sectorColour }}
              aria-hidden
            />
            <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              {org.sector} · {org.type}
            </span>
          </div>
          <h2 className="mt-1 text-lg font-semibold leading-tight text-slate-900">{org.name}</h2>
          {hasIllustrativeMapping && (
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800 ring-1 ring-amber-200">
              <span aria-hidden>✦</span> Illustrative role mapping
            </div>
          )}
          {org.categoryTags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {org.categoryTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                  title="Service type"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-sm text-slate-700">{org.description}</p>

      {uniqueBarriers.length > 0 && (
        <div className="mt-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Barriers addressed
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {uniqueBarriers.map((b) => (
              <span
                key={b}
                className="inline-flex items-center rounded-md bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-800 ring-1 ring-rose-200"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      )}

      <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-sm">
        <div>
          <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Geography served</dt>
          <dd className="mt-0.5 text-slate-700">{org.geographyServed}</dd>
        </div>
        {org.contact?.website && (
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Website</dt>
            <dd className="mt-0.5 truncate">
              <a
                href={org.contact.website}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                {org.contact.website.replace(/^https?:\/\//, "")}
              </a>
            </dd>
          </div>
        )}
      </dl>

      <hr className="my-5 border-slate-200" />

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
          Framework footprint
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          How this organisation is mapped in the coalition&rsquo;s J1–J6 framework.
          {mappings.length === 0 && " No mappings recorded."}
        </p>
        <div className="mt-3 space-y-2">
          {stages.map((stage) => {
            const stageMappings = byStage.get(stage) ?? [];
            const isOpen = openStages.has(stage);
            return (
              <div key={stage} className="overflow-hidden rounded-md border border-slate-200">
                <button
                  type="button"
                  onClick={() => toggleStage(stage)}
                  className="flex w-full items-center justify-between gap-2 bg-slate-50 px-3 py-2 text-left hover:bg-slate-100"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-medium text-slate-900">
                    {STAGE_TITLES[stage] ?? stage}
                  </span>
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center rounded-full bg-white px-1.5 py-0.5 font-medium text-slate-600 ring-1 ring-slate-200">
                      {stageMappings.length} mapping{stageMappings.length === 1 ? "" : "s"}
                    </span>
                    <svg
                      className={`h-4 w-4 transform transition-transform ${isOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <ul className="space-y-1.5 px-3 py-3">
                    {stageMappings.map((m) => (
                      <li key={m.id} className="flex items-start gap-2 text-xs text-slate-700">
                        <span
                          className={`mt-0.5 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${
                            ENGAGEMENT_BADGE[m.engagementType] ?? "bg-slate-100 text-slate-700 ring-slate-200"
                          }`}
                        >
                          {m.engagementType}
                        </span>
                        <span className="flex-1">
                          <span className="font-medium text-slate-800">{m.barrier}</span>
                          {m.stakeholderGroup && (
                            <>
                              <span className="mx-1 text-slate-400">·</span>
                              <span>{m.stakeholderGroup}</span>
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
