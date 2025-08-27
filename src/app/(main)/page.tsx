
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { AiInsights } from "@/components/dashboard/ai-insights";
import {
  Users,
  Ticket,
  DollarSign,
  Star,
} from "lucide-react";
import { MonthlyBookingsChart } from "@/components/analytics/monthly-bookings-chart";
import { TourRevenueShareChart } from "@/components/analytics/tour-revenue-share-chart";
import { BookingStatusDistributionChart } from "@/components/analytics/booking-status-distribution-chart";
import { customers, bookings, tours, pqr } from "@/lib/data";

export default function DashboardPage() {
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((acc, booking) => {
    if (booking.status === 'Canceled') return acc;
    const tour = tours.find(t => t.id === booking.tourId);
    return acc + (tour?.price || 0);
  }, 0);
  const totalCustomers = customers.length;
  const averageRating = pqr.length > 0 
    ? (pqr.reduce((acc, item) => acc + item.rating, 0) / pqr.length).toFixed(1) 
    : "N/A";

  return (
    <div>
      <PageHeader title="Dashboard" />
      <div className="grid gap-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Total Bookings" value={totalBookings.toLocaleString()} Icon={Ticket} />
          <KpiCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} Icon={DollarSign} />
          <KpiCard title="Active Customers" value={totalCustomers.toLocaleString()} Icon={Users} />
          <KpiCard title="Satisfaction" value={`${averageRating}/5`} Icon={Star} />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MonthlyBookingsChart />
            <TourRevenueShareChart />
        </div>
        <div className="grid grid-cols-1 gap-6">
             <BookingStatusDistributionChart />
        </div>
        <div className="grid grid-cols-1 gap-6">
          <AiInsights />
        </div>
      </div>
    </div>
  );
}
