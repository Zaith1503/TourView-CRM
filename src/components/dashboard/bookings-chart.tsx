"use client";

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { date: "Jan", bookings: 32 },
  { date: "Feb", bookings: 45 },
  { date: "Mar", bookings: 38 },
  { date: "Apr", bookings: 52 },
  { date: "May", bookings: 61 },
  { date: "Jun", bookings: 55 },
  { date: "Jul", bookings: 72 },
];

export function BookingsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bookings Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[250px] w-full">
          <LineChart data={chartData} accessibilityLayer>
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <Tooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="bookings"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{
                fill: "var(--color-primary)",
              }}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
