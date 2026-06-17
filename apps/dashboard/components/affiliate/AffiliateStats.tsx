import { KpiCard } from "@genmhy/ui";

import { getAffiliateStats } from "../../services/affiliate-stats.service";

export async function AffiliateStats() {
  const stats = await getAffiliateStats();

  return (
    <div className="grid gap-6 md:grid-cols-4">
      <KpiCard
        title="Affiliate Revenue"
        value={`$${stats.totalRevenue.toLocaleString()}`}
        change="TOTAL"
      />

      <KpiCard
        title="Paid Revenue"
        value={`$${stats.paidRevenue.toLocaleString()}`}
        change="PAID"
      />

      <KpiCard
        title="Pending Revenue"
        value={`$${stats.pendingRevenue.toLocaleString()}`}
        change="PENDING"
      />

      <KpiCard
        title="Top Network"
        value={stats.topNetwork}
        change="LEADER"
      />
    </div>
  );
}
