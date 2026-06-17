"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface AffiliateStatusChartProps {
  data: {
    status: string;
    revenue: number;
  }[];
}

export function AffiliateStatusChart({
  data,
}: AffiliateStatusChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="status" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="revenue"
            fill="#00E676"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
