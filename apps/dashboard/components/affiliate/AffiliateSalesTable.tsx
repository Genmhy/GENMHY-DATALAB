import { getAffiliateSales } from "../../services/affiliate-sales-supabase.service";

export async function AffiliateSalesTable() {
  const sales = await getAffiliateSales();

  const totalCommission =
    sales.reduce(
      (sum, sale) =>
        sum + Number(sale.commission),
      0
    );

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h3 className="mb-4 text-lg font-semibold">
        Affiliate Revenue
      </h3>

      <div className="mb-6 text-3xl font-bold">
        ${totalCommission.toLocaleString()}
      </div>

      <div className="space-y-3">
        {sales.map((sale) => (
          <div
            key={sale.id}
            className="flex items-center justify-between rounded-lg border border-white/10 p-3"
          >
            <span>{sale.product}</span>

            <span>{sale.network}</span>

            <span>
              ${Number(
                sale.commission
              ).toLocaleString()}
            </span>

            <span>{sale.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
