"use client";

import { useState } from "react";
import type { CommunityInsight } from "@/lib/types";

type Props = {
  insights: CommunityInsight[];
  selectedInsightId: string | null;
  onSelectInsight: (id: string | null) => void;
};

export function InsightsList({ insights, selectedInsightId, onSelectInsight }: Props) {
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section>
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Community intelligence
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Frontline observations from the coalition, pinned to where they were
            seen. Five seed entries below — Phase 2 would let the wider network
            contribute.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormOpen((o) => !o);
            setSubmitted(false);
          }}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          {formOpen ? "Cancel" : "+ Add insight"}
        </button>
      </div>

      {formOpen && (
        <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/50 p-4">
          {submitted ? (
            <div className="text-sm">
              <p className="font-medium text-emerald-700">Submitted for review.</p>
              <p className="mt-1 text-slate-600">
                In a real build, this would queue for admin moderation before being
                visible on the public map. Here it&rsquo;s a UI demonstration only.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormOpen(false);
                }}
                className="mt-3 text-xs font-medium text-blue-600 hover:underline"
              >
                Close
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Theme">
                  <select className={inputCls} defaultValue="Employment">
                    {["Education", "Employment", "Employability", "Health & wellbeing", "Disability", "Housing", "Youth", "Poverty", "Digital inclusion"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Population group">
                  <select className={inputCls} defaultValue="Young people">
                    {["Young people", "Families", "Older people", "Disabled people", "Minoritised communities", "Carers"].map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Observation">
                <textarea
                  className={`${inputCls} min-h-[80px]`}
                  placeholder="A specific frontline observation — what was seen, where, when, what it cost."
                  required
                />
              </Field>
              <Field label="Source (organisation, role, date)">
                <input className={inputCls} placeholder="e.g. Coalition partner, May 2026" required />
              </Field>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-md bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Submit for review
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Prototype demonstration. Nothing is stored.
              </p>
            </form>
          )}
        </div>
      )}

      <ul className="mt-4 space-y-2">
        {insights.map((i) => {
          const isSelected = i.id === selectedInsightId;
          return (
            <li key={i.id}>
              <button
                type="button"
                onClick={() => onSelectInsight(isSelected ? null : i.id)}
                className={`w-full rounded-lg border p-4 text-left transition ${
                  isSelected
                    ? "border-amber-400 bg-amber-50 shadow-sm ring-1 ring-amber-200"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                  <span className="inline-block h-2 w-2 rounded-full bg-amber-500" aria-hidden />
                  {i.theme} · {i.populationGroup}
                </div>
                <p className="mt-1 text-sm text-slate-800">{i.text}</p>
                <p className="mt-1 text-xs text-slate-500">{i.source}</p>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const inputCls =
  "block w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
