"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { bookings, customers, tours } from "@/lib/data";
import type { Booking } from "@/lib/types";
import Image from "next/image";

type EnrichedBooking = Booking & {
  customerName: string;
  customerAvatar: string;
  tourName: string;
  tourLocation: string;
};

const enrichedBookings: EnrichedBooking[] = bookings
  .filter(b => b.status === 'Confirmed')
  .map(booking => {
    const customer = customers.find(c => c.id === booking.customerId);
    const tour = tours.find(t => t.id === booking.tourId);
    return {
        ...booking,
        customerName: customer?.name || 'Unknown',
        customerAvatar: customer?.avatar ? `https://i.pravatar.cc/40?u=${customer.id}` : '/avatars/placeholder.png',
        tourName: tour?.name || 'Unknown Tour',
        tourLocation: tour?.location || 'Unknown Location'
    };
});

export function ScheduleCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const selectedDayBookings = date 
    ? enrichedBookings.filter(
        (booking) => format(booking.bookingDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
      )
    : [];

  const bookedDays = enrichedBookings.map(b => b.bookingDate);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
            <CardContent className="p-2">
                 <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="w-full"
                    modifiers={{ booked: bookedDays }}
                    modifiersStyles={{
                        booked: { 
                            border: "2px solid hsl(var(--primary))",
                            borderRadius: 'var(--radius)',
                         },
                    }}
                />
            </CardContent>
        </Card>
      </div>
      <div>
        <Card>
            <CardHeader>
                <CardTitle>
                    {date ? format(date, "PPP") : "Select a day"}
                </CardTitle>
                <CardDescription>
                    {selectedDayBookings.length} booking(s) scheduled.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {selectedDayBookings.length > 0 ? (
                        selectedDayBookings.map(booking => (
                           <div key={booking.id} className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                               <Image
                                   src={booking.customerAvatar}
                                   alt={booking.customerName}
                                   width={40}
                                   height={40}
                                   className="rounded-full"
                               />
                               <div>
                                   <p className="font-semibold">{booking.customerName}</p>
                                   <p className="text-sm text-muted-foreground">{booking.tourName}</p>
                               </div>
                           </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-8">No bookings for this day.</p>
                    )}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
