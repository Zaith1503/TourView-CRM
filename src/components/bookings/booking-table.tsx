"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Booking } from "@/lib/types";
import { bookings as allBookings, customers, tours } from "@/lib/data";

const bookingData = allBookings.map(booking => {
    const customer = customers.find(c => c.id === booking.customerId);
    const tour = tours.find(t => t.id === booking.tourId);
    return {
        ...booking,
        customerName: customer?.name || 'Unknown',
        tourName: tour?.name || 'Unknown',
    }
})

export function BookingTable() {
  const [bookings] = useState(bookingData);

  const getStatusVariant = (status: Booking["status"]) => {
    if (status === "Confirmed") return "default";
    if (status === "Pending") return "secondary";
    return "destructive";
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Tour</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell className="font-medium">{booking.customerName}</TableCell>
              <TableCell>{booking.tourName}</TableCell>
              <TableCell>{format(booking.bookingDate, "PPP")}</TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(booking.status)}>{booking.status}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                    <DropdownMenuItem><Pencil className="mr-2 h-4 w-4" /> Edit Booking</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Cancel Booking</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
