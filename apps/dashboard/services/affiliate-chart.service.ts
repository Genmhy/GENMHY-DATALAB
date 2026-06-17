import { getAffiliateSales } from "./affiliate-sales-supabase.service";

export async function getAffiliateChartData() {
  const sales = await getAffiliateSales();

  const grouped: Record<string, number> =
    {};

  sales.forEach((sale) => {
    grouped[sale.network] =
      (grouped[sale.network] || 0) +
      Number(sale.commission);
  });

  return Object.entries(grouped).map(
    ([network, revenue]) => ({
      network,
      revenue,
    })
  );
}
