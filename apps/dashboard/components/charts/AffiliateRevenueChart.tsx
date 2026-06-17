"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface AffiliateRevenueChartProps {
  data: {
    network: string;
    revenue: number;
  }[];
}

export function AffiliateRevenueChart({
  data,
}: AffiliateRevenueChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="network" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#f59e0b"
            fill="#f59e0b33"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
