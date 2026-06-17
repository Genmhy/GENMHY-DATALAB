interface KpiCardProps {
  title: string;
  value: string;
  change: string;
}

export function KpiCard({
  title,
  value,
  change,
}: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur">
      <p className="text-sm text-zinc-500">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-bold text-white">
        {value}
      </h3>

      <p className="mt-2 text-sm text-emerald-400">
        {change}
      </p>
    </div>
  );
}
