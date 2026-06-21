import type { Indicator } from "@/lib/types";

export function DashboardCards({ indicators }: { indicators: Indicator[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {indicators.map((i) => (
        <Card key={i.id} indicator={i} />
      ))}
    </div>
  );
}

function Card({ indicator }: { indicator: Indicator }) {
  const illustrative = (indicator.source || "").toLowerCase().includes("illustrative");
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {indicator.name}
        </h3>
        {illustrative && (
          <span className="rounded-sm bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800 ring-1 ring-amber-200">
            illustrative
          </span>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-semibold text-slate-900">{indicator.value}</span>
        {indicator.unit && (
          <span className="text-sm text-slate-500">{indicator.unit}</span>
        )}
      </div>
      {indicator.context && (
        <p className="mt-1 text-xs text-slate-600">{indicator.context}</p>
      )}
      <p className="mt-2 text-[10px] text-slate-400">
        {indicator.source} · {indicator.asOfDate}
      </p>
    </article>
  );
}
