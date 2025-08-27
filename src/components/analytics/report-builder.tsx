"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BarChart as BarChartIcon, LineChart as LineChartIcon, PieChart as PieChartIcon, Rows, Columns } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ResponsiveContainer, Bar, XAxis, YAxis, Tooltip, Legend, Line, Pie, Cell, BarChart, LineChart, PieChart } from "recharts";
import { ChartContainer, ChartTooltipContent, ChartLegendContent } from "@/components/ui/chart";
import { bookings, tours } from "@/lib/data";
import { format, getMonth } from "date-fns";

const metrics = [
    { value: 'bookings', label: 'Total Bookings' },
    { value: 'revenue', label: 'Total Revenue' },
];

const dimensions = [
    { value: 'tour', label: 'Tour' },
    { value: 'month', label: 'Month' },
    { value: 'status', label: 'Booking Status' },
]

const chartTypes = [
    { value: 'bar', label: 'Bar Chart', icon: BarChartIcon },
    { value: 'line', label: 'Line Chart', icon: LineChartIcon },
    { value: 'pie', label: 'Pie Chart', icon: PieChartIcon },
]

type ChartData = { name: string, value: number, fill?: string }[];

export function ReportBuilder() {
  const [metric, setMetric] = useState<string>('');
  const [dimension, setDimension] = useState<string>('');
  const [chartType, setChartType] = useState<string>('bar');
  const [chartData, setChartData] = useState<ChartData | null>(null);

  const canGenerate = metric && dimension;

  const handleGenerateReport = () => {
    let data: { [key: string]: number } = {};

    if (metric === 'bookings') {
      if (dimension === 'tour') {
        bookings.forEach(b => {
          const tourName = tours.find(t => t.id === b.tourId)?.name || 'Unknown';
          data[tourName] = (data[tourName] || 0) + 1;
        });
      } else if (dimension === 'month') {
         bookings.forEach(b => {
             const month = format(b.bookingDate, 'MMM');
             data[month] = (data[month] || 0) + 1;
         });
      } else if (dimension === 'status') {
        bookings.forEach(b => {
            data[b.status] = (data[b.status] || 0) + 1;
        });
      }
    } else if (metric === 'revenue') {
        if (dimension === 'tour') {
            bookings.forEach(b => {
                const tour = tours.find(t => t.id === b.tourId);
                if (tour) {
                    data[tour.name] = (data[tour.name] || 0) + tour.price;
                }
            });
        } else if (dimension === 'month') {
            bookings.forEach(b => {
                const tour = tours.find(t => t.id === b.tourId);
                const month = format(b.bookingDate, 'MMM');
                if (tour) {
                    data[month] = (data[month] || 0) + tour.price;
                }
            });
        } else if (dimension === 'status') {
            // This combination might not be very insightful, but we can support it.
            bookings.forEach(b => {
                const tour = tours.find(t => t.id === b.tourId);
                if (tour) {
                    data[b.status] = (data[b.status] || 0) + tour.price;
                }
            });
        }
    }

    const formattedData: ChartData = Object.entries(data).map(([name, value], index) => ({
        name,
        value,
        fill: `hsl(var(--chart-${(index % 5) + 1}))`
    }));

    if (dimension === 'month') {
        const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        formattedData.sort((a,b) => monthOrder.indexOf(a.name) - monthOrder.indexOf(b.name));
    }

    setChartData(formattedData);
  };

  const renderChart = () => {
    if (!chartData) return null;

    const chartConfig = chartData.reduce((acc, item) => {
        acc[item.name] = { label: item.name, color: item.fill };
        return acc;
    }, {} as any);

    if (chartType === 'bar') {
        return (
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <BarChart data={chartData} accessibilityLayer>
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend content={<ChartLegendContent />} />
                    <Bar dataKey="value" name="Value" radius={4}>
                        {chartData.map(d => <Cell key={d.name} fill={d.fill} />)}
                    </Bar>
                </BarChart>
            </ChartContainer>
        )
    }

    if (chartType === 'line') {
        return (
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart data={chartData} accessibilityLayer>
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend content={<ChartLegendContent />} />
                    <Line type="monotone" dataKey="value" name="Value" stroke="hsl(var(--primary))" strokeWidth={2} dot />
                </LineChart>
            </ChartContainer>
        )
    }

    if (chartType === 'pie') {
        return (
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <PieChart>
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend content={<ChartLegendContent />} />
                    <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                        {chartData.map(d => <Cell key={d.name} fill={d.fill} />)}
                    </Pie>
                </PieChart>
            </ChartContainer>
        )
    }

    return null;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select value={metric} onValueChange={setMetric}>
          <SelectTrigger>
            <Rows className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Select a Metric" />
          </SelectTrigger>
          <SelectContent>
            {metrics.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={dimension} onValueChange={setDimension}>
          <SelectTrigger>
            <Columns className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Select a Dimension" />
          </SelectTrigger>
          <SelectContent>
            {dimensions.map(d => <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={chartType} onValueChange={setChartType}>
          <SelectTrigger>
            <BarChartIcon className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Select Chart Type" />
          </SelectTrigger>
          <SelectContent>
            {chartTypes.map(c => (
              <SelectItem key={c.value} value={c.value}>
                <div className="flex items-center gap-2">
                    <c.icon className="h-4 w-4" />
                    {c.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-end">
        <Button onClick={handleGenerateReport} disabled={!canGenerate}>
          Generate Report
        </Button>
      </div>
      <div className="pt-4 min-h-[320px]">
        {chartData ? renderChart() : (
            <Alert>
                <BarChartIcon className="h-4 w-4" />
                <AlertTitle>Build a new report</AlertTitle>
                <AlertDescription>
                    Select a metric and a dimension to generate a new chart.
                </AlertDescription>
            </Alert>
        )}
      </div>
    </div>
  );
}
