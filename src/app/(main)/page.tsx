import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { BookingsChart } from "@/components/dashboard/bookings-chart";
import { AiInsights } from "@/components/dashboard/ai-insights";
import {
  Users,
  Ticket,
  DollarSign,
  Star,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div>
      <PageHeader title="Dashboard" />
      <div className="grid gap-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Total Bookings" value="1,250" Icon={Ticket} />
          <KpiCard title="Total Revenue" value="$82,450" Icon={DollarSign} />
          <KpiCard title="Active Customers" value="342" Icon={Users} />
          <KpiCard title="Satisfaction" value="4.8/5" Icon={Star} />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevenueChart />
          <BookingsChart />
        </div>
        <div className="grid grid-cols-1">
          <AiInsights />
        </div>
      </div>
    </div>
  );
}
