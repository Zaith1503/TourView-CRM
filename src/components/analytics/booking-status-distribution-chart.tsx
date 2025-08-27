"use client"

import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { bookings } from "@/lib/data";

const statusCounts = bookings.reduce((acc, booking) => {
    acc[booking.status] = (acc[booking.status] || 0) + 1;
    return acc;
}, {} as Record<string, number>);

const chartData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

const COLORS = {
    Confirmed: 'hsl(var(--chart-2))',
    Pending: 'hsl(var(--chart-4))',
    Canceled: 'hsl(var(--destructive))',
};

export function BookingStatusDistributionChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Booking Status</CardTitle>
                <CardDescription>Distribution of booking statuses.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                        <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                            ))}
                        </Pie>
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
