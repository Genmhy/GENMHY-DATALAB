import { supabase } from "@genmhy/database";

export async function getTrafficChartData() {
  const { data, error } = await supabase
    .from("traffic_monthly")
    .select("month,visits")
    .order("id", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  return (data ?? []).map((item) => ({
    month: item.month,
    traffic: Number(item.visits),
  }));
}
