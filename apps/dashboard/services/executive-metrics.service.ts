import { supabase } from "@genmhy/database";

export async function getExecutiveMetrics() {
  const { data, error, count } = await supabase
    .from("executive_metrics")
    .select("*", {
      count: "exact",
    });

  console.log("========== EXECUTIVE ==========");
  console.log("COUNT:", count);
  console.log("DATA:", JSON.stringify(data, null, 2));
  console.log("ERROR:", JSON.stringify(error, null, 2));
  console.log("===============================");

  if (error) {
    throw error;
  }

  return (
    data?.[0] ?? {
      mrr: 0,
      arr: 0,
      total_revenue: 0,
      affiliate_revenue: 0,
      top_network: "N/A",
      top_product: "N/A",
    }
  );
}
