import { supabase } from "@genmhy/database";

export async function getDashboardOverview() {
  const [
    revenueResult,
    affiliateResult,
    trafficResult,
    agentsResult,
  ] = await Promise.all([
    supabase
      .from("revenue")
      .select("amount"),

    supabase
      .from("affiliate_sales")
      .select("commission"),

    supabase
      .from("traffic_metrics")
      .select("*")
      .order("created_at", {
        ascending: false,
      })
      .limit(1)
      .single(),

    supabase
      .from("agents")
      .select("*", {
        count: "exact",
      }),
  ]);

  console.log("========== TRAFFIC ==========");
  console.log(
    "TRAFFIC RESULT:",
    JSON.stringify(
      trafficResult.data,
      null,
      2
    )
  );

  console.log(
    "TRAFFIC ERROR:",
    JSON.stringify(
      trafficResult.error,
      null,
      2
    )
  );

  console.log("=============================");

  const revenue =
    revenueResult.data?.reduce(
      (sum, row) =>
        sum + Number(row.amount),
      0
    ) ?? 0;

  const affiliateRevenue =
    affiliateResult.data?.reduce(
      (sum, row) =>
        sum + Number(row.commission),
      0
    ) ?? 0;

  const traffic =
    trafficResult.data?.visits ?? 0;

  const trafficGrowth =
    trafficResult.data?.growth ?? "0%";

  const agents =
    agentsResult.count ?? 0;

  return {
    revenue: `$${revenue.toLocaleString()}`,
    revenueGrowth: "REAL",

    affiliateRevenue:
      `$${affiliateRevenue.toLocaleString()}`,

    affiliateGrowth: "REAL",

    traffic:
      traffic.toLocaleString(),

    trafficGrowth,

    agents:
      agents.toString(),

    agentsStatus: "LIVE",
  };
}
