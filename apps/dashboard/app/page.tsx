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

import { ExecutiveStats } from "../components/executive/ExecutiveStats";

import { AffiliateStatusSection } from "../components/affiliate/AffiliateStatusSection";
import { AffiliateRevenueSection } from "../components/affiliate/AffiliateRevenueSection";
import { AffiliateStats } from "../components/affiliate/AffiliateStats";
import { AffiliateSalesTable } from "../components/affiliate/AffiliateSalesTable";

import { RevenueChart } from "../components/charts/RevenueChart";
import { getTrafficChartData } from "../services/traffic-chart-supabase.service";
import { TrafficChart } from "../components/charts/TrafficChart";

import { AgentsTable } from "../components/agents/AgentsTable";
import { AutomationTable } from "../components/automation/AutomationTable";
import { SystemHealth } from "../components/system/SystemHealth";
import { RevenueTable } from "../components/revenue/RevenueTable";

import { getDashboardOverview } from "../services/dashboard-overview.service";
import { getRevenueChartData } from "../services/revenue-chart-supabase.service";

export default async function DashboardPage() {
  const metrics =
    await getDashboardOverview();

  const revenueChartData =
    await getRevenueChartData();

  const trafficChartData =
    await getTrafficChartData();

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

            {/* Executive Intelligence */}
            <div className="mb-8">
              <ExecutiveStats />
            </div>

            {/* Real KPIs */}
            <div className="mb-8 grid gap-6 md:grid-cols-4">
              <KpiCard
                title="Revenue"
                value={metrics.revenue}
                change={metrics.revenueGrowth}
              />

              <KpiCard
                title="Affiliate Revenue"
                value={metrics.affiliateRevenue}
                change={metrics.affiliateGrowth}
              />

              <KpiCard
                title="Traffic"
                value={metrics.traffic}
                change={metrics.trafficGrowth}
              />

              <KpiCard
                title="AI Agents"
                value={metrics.agents}
                change={metrics.agentsStatus}
              />
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              <ChartContainer title="Revenue Trend">
                <RevenueChart
                  data={revenueChartData}
                />
              </ChartContainer>

              <ChartContainer title="Traffic Analytics">
                <TrafficChart
                  data={trafficChartData}
                />
              </ChartContainer>

            </div>

            {/* Operations */}
            <div className="mt-6">
              <AgentsTable />
            </div>

            <div className="mt-6">
              <AutomationTable />
            </div>

            <div className="mt-6">
              <SystemHealth />
            </div>

            {/* Affiliate Intelligence */}
            <div className="mt-6">
              <AffiliateStats />
            </div>

            <div className="mt-6">
              <AffiliateSalesTable />
            </div>

            <div className="mt-6">
              <AffiliateRevenueSection />
            </div>

            <div className="mt-6">
              <AffiliateStatusSection />
            </div>

            {/* Revenue Layer */}
            <div className="mt-6">
              <RevenueTable />
            </div>
          </div>
        </Container>
      </div>
    </DashboardLayout>
  );
}
