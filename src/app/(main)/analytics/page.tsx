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
import { MonthlyBookingsChart } from "@/components/analytics/monthly-bookings-chart";
import { TourRevenueShareChart } from "@/components/analytics/tour-revenue-share-chart";
import { BookingStatusDistributionChart } from "@/components/analytics/booking-status-distribution-chart";
import { useState } from "react";
import { ReportBuilder } from "@/components/analytics/report-builder";

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState("90");
  return (
    <div>
      <PageHeader title="Analytics Dashboard">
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
      <div className="grid gap-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MonthlyBookingsChart />
            <TourRevenueShareChart />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <BookingStatusDistributionChart />
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Custom Report Builder</CardTitle>
                    <CardDescription>
                        Create your own charts by selecting metrics and dimensions.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ReportBuilder />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
