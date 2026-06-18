"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface TrafficChartProps {
  data: {
    month: string;
    traffic: number;
  }[];
}

export function TrafficChart({
  data,
}: TrafficChartProps) {
  return (
    <AreaChart
      width={500}
      height={280}
      data={data}
    >
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="month" />

      <YAxis />

      <Tooltip />

      <Area
        type="monotone"
        dataKey="traffic"
        stroke="#22c55e"
        fill="#22c55e33"
      />
    </AreaChart>
  );
}
