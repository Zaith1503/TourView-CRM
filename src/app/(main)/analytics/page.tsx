"use client";

import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { ReportBuilder } from "@/components/analytics/report-builder";

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState("90");
  return (
    <div>
      <PageHeader title="Analytics & Reports">
        <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
                <SelectItem value="365">Last 365 days</SelectItem>
            </SelectContent>
        </Select>
      </PageHeader>
      <Card>
          <CardHeader>
              <CardTitle>Custom Report Builder</CardTitle>
              <CardDescription>
                  Create your own charts by selecting metrics, dimensions, and chart types to analyze your data in real-time.
              </CardDescription>
          </CardHeader>
          <CardContent>
              <ReportBuilder />
          </CardContent>
      </Card>
    </div>
  );
}
