import {
  ChartContainer,
} from "@genmhy/ui";

import { AffiliateRevenueChart } from "../charts/AffiliateRevenueChart";

import { getAffiliateChartData } from "../../services/affiliate-chart.service";

export async function AffiliateRevenueSection() {
  const data =
    await getAffiliateChartData();

  return (
    <ChartContainer title="Affiliate Revenue Chart">
      <AffiliateRevenueChart
        data={data}
      />
    </ChartContainer>
  );
}
