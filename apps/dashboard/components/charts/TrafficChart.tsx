"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", traffic: 42000 },
  { month: "Feb", traffic: 51000 },
  { month: "Mar", traffic: 62000 },
  { month: "Apr", traffic: 71000 },
  { month: "May", traffic: 84000 },
];

export function TrafficChart() {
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
