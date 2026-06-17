import { KpiCard } from "@genmhy/ui";

import { getExecutiveMetrics } from "../../services/executive-metrics.service";

export async function ExecutiveStats() {
  const metrics =
    await getExecutiveMetrics();

  return (
    <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
      <KpiCard
        title="MRR"
        value={`$${Number(
          metrics.mrr
        ).toLocaleString()}`}
        change="MONTHLY"
      />

      <KpiCard
        title="ARR"
        value={`$${Number(
          metrics.arr
        ).toLocaleString()}`}
        change="ANNUAL"
      />

      <KpiCard
        title="Revenue"
        value={`$${Number(
          metrics.total_revenue
        ).toLocaleString()}`}
        change="TOTAL"
      />

      <KpiCard
        title="Affiliate"
        value={`$${Number(
          metrics.affiliate_revenue
        ).toLocaleString()}`}
        change="AFFILIATE"
      />

      <KpiCard
        title="Top Network"
        value={metrics.top_network}
        change="LEADER"
      />

      <KpiCard
        title="Top Product"
        value={metrics.top_product}
        change="WINNER"
      />
    </div>
  );
}
