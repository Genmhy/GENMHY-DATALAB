import {
  ChartContainer,
} from "@genmhy/ui";

import { AffiliateStatusChart } from "../charts/AffiliateStatusChart";

import { getAffiliateStatusChartData } from "../../services/affiliate-status-chart.service";

export async function AffiliateStatusSection() {
  const data =
    await getAffiliateStatusChartData();

  return (
    <ChartContainer title="Paid vs Pending Revenue">
      <AffiliateStatusChart
        data={data}
      />
    </ChartContainer>
  );
}
