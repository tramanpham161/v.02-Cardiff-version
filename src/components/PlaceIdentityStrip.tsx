export function PlaceIdentityStrip({
  name,
  geographyType,
  population,
  lastUpdated,
}: {
  name: string;
  geographyType: string;
  population: number;
  lastUpdated: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-md bg-slate-50 px-4 py-3 text-sm ring-1 ring-slate-200">
      <span className="font-semibold text-slate-900">{name}</span>
      <span className="text-slate-500">·</span>
      <span className="text-slate-600">{geographyType}</span>
      <span className="text-slate-500">·</span>
      <span className="text-slate-600">
        Population <span className="font-medium text-slate-800">{population.toLocaleString()}</span>
      </span>
      <span className="ml-auto text-xs text-slate-500">Last updated {lastUpdated}</span>
    </div>
  );
}
