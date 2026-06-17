import { getAffiliateSales } from "./affiliate-sales-supabase.service";

export async function getAffiliateStats() {
  const sales = await getAffiliateSales();

  const totalRevenue = sales.reduce(
    (sum, sale) =>
      sum + Number(sale.commission),
    0
  );

  const paidRevenue = sales
    .filter(
      (sale) => sale.status === "PAID"
    )
    .reduce(
      (sum, sale) =>
        sum + Number(sale.commission),
      0
    );

  const pendingRevenue = sales
    .filter(
      (sale) => sale.status === "PENDING"
    )
    .reduce(
      (sum, sale) =>
        sum + Number(sale.commission),
      0
    );

  const networks: Record<string, number> =
    {};

  sales.forEach((sale) => {
    networks[sale.network] =
      (networks[sale.network] || 0) + 1;
  });

  const topNetwork =
    Object.entries(networks).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] ?? "N/A";

  return {
    totalRevenue,
    paidRevenue,
    pendingRevenue,
    topNetwork,
  };
}
