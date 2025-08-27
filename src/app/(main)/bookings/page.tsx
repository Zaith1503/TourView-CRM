"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { BookingTable } from "@/components/bookings/booking-table";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BookingForm } from "@/components/bookings/booking-form";

export default function BookingsPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div>
      <PageHeader title="Manage Bookings">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Booking
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create a New Booking</DialogTitle>
              <DialogDescription>
                Select a customer, tour, and date to create a new booking.
              </DialogDescription>
            </DialogHeader>
            <BookingForm onSuccess={() => setDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </PageHeader>
      <BookingTable />
    </div>
  );
}
