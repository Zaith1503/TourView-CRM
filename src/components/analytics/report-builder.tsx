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
import { BarChart, LineChart, PieChart, Rows, Columns } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ResponsiveContainer, Bar, XAxis, YAxis, Tooltip, Legend, Line, Pie, Cell } from "recharts";
import { ChartContainer, ChartTooltipContent, ChartLegendContent } from "@/components/ui/chart";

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
    { value: 'bar', label: 'Bar Chart', icon: BarChart },
    { value: 'line', label: 'Line Chart', icon: LineChart },
    { value: 'pie', label: 'Pie Chart', icon: PieChart },
]

export function ReportBuilder() {
  const [metric, setMetric] = useState<string>('');
  const [dimension, setDimension] = useState<string>('');
  const [chartType, setChartType] = useState<string>('bar');

  const canGenerate = metric && dimension;

  const handleGenerateReport = () => {
    alert(`Generating a ${chartType} chart for ${metric} by ${dimension}`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select value={metric} onValueChange={setMetric}>
          <SelectTrigger>
            <Rows className="mr-2" />
            <SelectValue placeholder="Select a Metric" />
          </SelectTrigger>
          <SelectContent>
            {metrics.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={dimension} onValueChange={setDimension}>
          <SelectTrigger>
            <Columns className="mr-2" />
            <SelectValue placeholder="Select a Dimension" />
          </SelectTrigger>
          <SelectContent>
            {dimensions.map(d => <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={chartType} onValueChange={setChartType}>
          <SelectTrigger>
            <BarChart className="mr-2" />
            <SelectValue placeholder="Select Chart Type" />
          </SelectTrigger>
          <SelectContent>
            {chartTypes.map(c => (
              <SelectItem key={c.value} value={c.value}>
                <div className="flex items-center gap-2">
                    <c.icon />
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
      <div className="pt-4">
        {!canGenerate && (
            <Alert>
                <BarChart className="h-4 w-4" />
                <AlertTitle>Build a new report</AlertTitle>
                <AlertDescription>
                    Select a metric and a dimension to generate a new chart.
                </AlertDescription>
            </Alert>
        )}
        {/* Placeholder for where the generated chart would go */}
      </div>
    </div>
  );
}
