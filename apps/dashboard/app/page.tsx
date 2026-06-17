export const dynamic = "force-dynamic";

import {
  DashboardLayout,
  Sidebar,
  Container,
  KpiCard,
  ChartContainer,
  PageHeader,
  TopBar,
} from "@genmhy/ui";

import { AffiliateStatusSection } from "../components/affiliate/AffiliateStatusSection";
import { AffiliateRevenueSection } from "../components/affiliate/AffiliateRevenueSection";
import { AffiliateStats } from "../components/affiliate/AffiliateStats";
import { RevenueChart } from "../components/charts/RevenueChart";
import { TrafficChart } from "../components/charts/TrafficChart";

import { AgentsTable } from "../components/agents/AgentsTable";
import { AutomationTable } from "../components/automation/AutomationTable";
import { SystemHealth } from "../components/system/SystemHealth";
import { RevenueTable } from "../components/revenue/RevenueTable";
import { AffiliateSalesTable } from "../components/affiliate/AffiliateSalesTable";

import { getMetricsFromSupabase } from "../services/dashboard-supabase.service";
import { getRevenueChartData } from "../services/revenue-chart-supabase.service";

export default async function DashboardPage() {
  const metrics = await getMetricsFromSupabase();

  const revenueChartData =
    await getRevenueChartData();

  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <div className="flex-1">
        <TopBar />

        <Container>
          <div className="py-10">
            <PageHeader
              title="Command Center"
              description="Unified intelligence layer for GENMHY DATALAB"
            />

            <div className="mb-8 grid gap-6 md:grid-cols-4">
              <KpiCard
                title="Revenue"
                value={metrics.revenue}
                change={metrics.revenue_growth}
              />

              <KpiCard
                title="Affiliate Revenue"
                value={metrics.affiliate_revenue}
                change={metrics.affiliate_growth}
              />

              <KpiCard
                title="Traffic"
                value={metrics.traffic}
                change={metrics.traffic_growth}
              />

              <KpiCard
                title="AI Agents"
                value={metrics.agents}
                change={metrics.agents_status}
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <ChartContainer title="Revenue Trend">
                <RevenueChart
                  data={revenueChartData}
                />
              </ChartContainer>

              <ChartContainer title="Traffic Analytics">
                <TrafficChart />
              </ChartContainer>
            </div>

            <div className="mt-6">
              <AgentsTable />
            </div>

            <div className="mt-6">
              <AutomationTable />
            </div>

            <div className="mt-6">
              <SystemHealth />
            </div>

            <div className="mt-6">
              <AffiliateStats />
            </div>

            <div className="mt-6">
              <AffiliateSalesTable />
                 <div className="mt-6">
                   <AffiliateRevenueSection />
                     <div className="mt-6">
                        <AffiliateStatusSection />
                     </div>
                   </div>
                 </div>
               </div>
        </Container>
      </div>
    </DashboardLayout>
  );
}
