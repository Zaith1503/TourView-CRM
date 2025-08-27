"use client";

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { tours, bookings } from "@/lib/data"

const revenueByTour = bookings.reduce((acc, booking) => {
    if (booking.status === 'Canceled') return acc;
    const tour = tours.find(t => t.id === booking.tourId);
    if (tour) {
        acc[tour.name] = (acc[tour.name] || 0) + tour.price;
    }
    return acc;
}, {} as Record<string, number>);


const chartData = Object.entries(revenueByTour).map(([name, revenue], index) => ({
    name,
    revenue,
    fill: `hsl(var(--chart-${(index % 5) + 1}))`
}))


export function TourRevenueShareChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tour Revenue Share</CardTitle>
        <CardDescription>
          Distribution of total revenue across different tours.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={{}}
          className="mx-auto aspect-square h-[250px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel formatter={(value) => `$${value.toLocaleString()}`} />}
              />
              <Pie
                data={chartData}
                dataKey="revenue"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
