"use client";

import { useState } from "react";

const EXPORTS = [
  { id: "place-snapshot", label: "Place snapshot", note: "Cardiff-wide PDF — coming in Phase 2." },
  { id: "theme-insight", label: "Theme insight note", note: "Theme-scoped briefing — coming in Phase 2." },
  { id: "map-export", label: "Map export (PNG)", note: "Static PNG of the current view — coming in Phase 2." },
  { id: "funder-briefing", label: "Funder briefing", note: "Funder-facing pack — coming in Phase 2." },
  { id: "working-group-pack", label: "Working group pack", note: "Coalition working-group pack — coming in Phase 2." },
];

export function ExportButtons() {
  const [toast, setToast] = useState<string | null>(null);

  const trigger = (id: string) => {
    const exp = EXPORTS.find((e) => e.id === id);
    if (!exp) return;
    setToast(exp.note);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <section className="relative">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">Export and share</h2>
      <p className="mt-1 text-sm text-slate-600">
        Buttons render to make the proposition concrete. v0.1 stubs the export
        flow; the actual generators are scoped for Phase 2.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {EXPORTS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => trigger(e.id)}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {e.label}
          </button>
        ))}
      </div>
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 max-w-xs rounded-md bg-slate-900 px-3 py-2 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </section>
  );
}
