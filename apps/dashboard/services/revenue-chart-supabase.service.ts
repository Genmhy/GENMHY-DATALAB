import { supabase } from "@genmhy/database";

export async function getRevenueChartData() {
  const { data, error } = await supabase
    .from("revenue_monthly")
    .select("month,revenue")
    .order("id", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  return (data ?? []).map((item) => ({
    month: item.month,
    revenue: Number(item.revenue),
  }));
}
