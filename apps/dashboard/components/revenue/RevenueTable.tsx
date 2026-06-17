import { getRevenueFromSupabase } from "../../services/revenue-supabase.service";

export async function RevenueTable() {
  const revenue = await getRevenueFromSupabase();

  const totalRevenue =
    revenue?.reduce(
      (sum, item) => sum + Number(item.amount),
      0
    ) ?? 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h3 className="mb-4 text-lg font-semibold">
        Revenue Layer
      </h3>

      <div className="mb-6 text-3xl font-bold">
        ${totalRevenue.toLocaleString()}
      </div>

      <div className="space-y-3">
        {revenue?.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border border-white/10 p-3"
          >
            <span>{item.source}</span>

            <span>{item.type}</span>

            <span>
              ${Number(item.amount).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
