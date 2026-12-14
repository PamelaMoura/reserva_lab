export default function Carregando() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-7 w-48 rounded bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-28 rounded-xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
