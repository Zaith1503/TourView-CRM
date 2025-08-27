"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { TourCard } from "@/components/tours/tour-card";
import { tours } from "@/lib/data";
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
import { TourForm } from "@/components/tours/tour-form";

export default function ToursPage() {
    const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div>
      <PageHeader title="Manage Tours">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Tour
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add a New Tour</DialogTitle>
              <DialogDescription>
                Fill in the details for the new tour.
              </DialogDescription>
            </DialogHeader>
            <TourForm onSuccess={() => setDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </PageHeader>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>
    </div>
  );
}
