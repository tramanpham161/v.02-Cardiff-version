// v0.2 (BUILD_BRIEF.md §0.6) — renamed from "Possible gaps and opportunities"
// to "Emerging gaps and potential workstreams". Each gap card now ends with
// a "Could become workstream:" line where one is authored. When the user is
// on the workstreams path, the parent passes an optional list of stubbed
// workstream cards that surface above the gaps.

import type { Gap, Stage, Workstream } from "@/lib/types";
import { STAGE_LABELS } from "@/lib/types";

const BASIS_LABEL: Record<Gap["basis"], string> = {
  indicator: "From indicator data",
  "org-density": "From org-density",
  insight: "From community insight",
  "filter-derived": "From filter-derived view",
};

const STATUS_LABEL: Record<Workstream["status"], string> = {
  exploring: "Exploring",
  forming: "Forming",
  active: "Active",
  planned: "Planned",
};

const STATUS_STYLE: Record<Workstream["status"], string> = {
  exploring: "bg-slate-100 text-slate-700 ring-slate-200",
  forming: "bg-blue-100 text-blue-800 ring-blue-200",
  active: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  planned: "bg-violet-100 text-violet-800 ring-violet-200",
};

type Props = {
  gaps: Gap[];
  /** When provided, renders the workstream cards above the gap cards. */
  workstreams?: Workstream[];
};

export function GapsPanel({ gaps, workstreams }: Props) {
  return (
    <section>
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
        Emerging gaps and potential workstreams
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Surfaced from the data and community insight. v0.2 ships authored
        gap cards plus a small set of illustrative workstreams to show how
        the picture could turn into next-step activity.
      </p>

      {workstreams && workstreams.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Illustrative workstreams
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {workstreams.map((w) => (
              <WorkstreamCard key={w.id} workstream={w} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-5">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Gaps emerging from the data
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {gaps.map((g) => (
            <article
              key={g.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                {BASIS_LABEL[g.basis]}
              </div>
              <h3 className="mt-1 text-sm font-semibold text-slate-900">{g.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{g.body}</p>
              {g.potentialWorkstream && (
                <p className="mt-2 rounded-md bg-blue-50 px-2.5 py-1.5 text-[12px] text-blue-900 ring-1 ring-blue-100">
                  <span className="font-semibold">Could become workstream:</span>{" "}
                  {g.potentialWorkstream}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkstreamCard({ workstream }: { workstream: Workstream }) {
  const stageLabel =
    workstream.stage === "Cross-stage"
      ? "Cross-stage"
      : STAGE_LABELS[workstream.stage as Stage] ?? workstream.stage;
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-gradient-to-br from-white to-blue-50/40 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <span
          className={
            "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 " +
            STATUS_STYLE[workstream.status]
          }
        >
          {STATUS_LABEL[workstream.status]}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800 ring-1 ring-amber-200">
          <span aria-hidden>✦</span> Illustrative
        </span>
      </div>
      <h3 className="text-sm font-semibold leading-tight text-slate-900">
        {workstream.title}
      </h3>
      <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {stageLabel} · {workstream.participatingOrgIds.length} participating orgs
      </div>
      <p className="text-[12px] leading-snug text-slate-700">{workstream.summary}</p>
      <div className="text-[11px] italic text-slate-500">{workstream.focus}</div>
    </article>
  );
}
