"use client";

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { tours } from "@/lib/data"

const chartData = tours.map(tour => ({
    name: tour.name,
    revenue: tour.price * Math.floor(Math.random() * 50 + 10), // Mocked revenue
    fill: `hsl(${Math.random() * 360}, 70%, 50%)`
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
                content={<ChartTooltipContent hideLabel />}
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
