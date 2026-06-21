"use client";

// v0.2 journey-stage explainer (BUILD_BRIEF.md §0.5).
// A six-chip strip that doubles as the stage filter. Replaces the v0.1
// J1/J2/J3 dropdown so a coalition viewer can see the whole arc at a glance
// and click straight into the stage they want.

import type { Stage } from "@/lib/types";
import { STAGE_LABELS } from "@/lib/types";

type Props = {
  selected: Stage | null;
  onSelect: (s: Stage | null) => void;
};

const STAGE_ORDER: Stage[] = ["J1", "J2", "J3", "J4", "J5", "J6"];

export function JourneyStageStrip({ selected, onSelect }: Props) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="flex items-baseline gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Journey stage
          </span>
          <span className="text-[11px] text-slate-500">
            The arc of someone&rsquo;s working life — click a stage to focus the pins.
          </span>
        </div>
        {selected && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-[11px] font-medium text-blue-600 hover:underline"
          >
            Clear stage
          </button>
        )}
      </div>
      <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {STAGE_ORDER.map((s, i) => {
          const isActive = selected === s;
          return (
            <li key={s}>
              <button
                type="button"
                onClick={() => onSelect(isActive ? null : s)}
                aria-pressed={isActive}
                className={
                  "group flex w-full flex-col items-start gap-0.5 rounded-md border px-2.5 py-1.5 text-left transition " +
                  (isActive
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50")
                }
              >
                <span
                  className={
                    "text-[10px] font-semibold uppercase tracking-wide " +
                    (isActive ? "text-blue-700" : "text-slate-400")
                  }
                >
                  {`Stage ${i + 1} · ${s}`}
                </span>
                <span
                  className={
                    "text-[12px] font-medium leading-tight " +
                    (isActive ? "text-slate-900" : "text-slate-700")
                  }
                >
                  {STAGE_LABELS[s]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
