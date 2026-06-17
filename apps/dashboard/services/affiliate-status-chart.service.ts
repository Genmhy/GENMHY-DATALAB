import { getAffiliateSales } from "./affiliate-sales-supabase.service";

export async function getAffiliateStatusChartData() {
  const sales = await getAffiliateSales();

  const paid = sales
    .filter(
      (sale) => sale.status === "PAID"
    )
    .reduce(
      (sum, sale) =>
        sum + Number(sale.commission),
      0
    );

  const pending = sales
    .filter(
      (sale) => sale.status === "PENDING"
    )
    .reduce(
      (sum, sale) =>
        sum + Number(sale.commission),
      0
    );

  return [
    {
      status: "PAID",
      revenue: paid,
    },
    {
      status: "PENDING",
      revenue: pending,
    },
  ];
}
