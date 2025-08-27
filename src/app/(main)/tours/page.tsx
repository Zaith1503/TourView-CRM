
"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { TourCard } from "@/components/tours/tour-card";
import { tours as initialTours } from "@/lib/data";
import type { Tour } from "@/lib/types";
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
  const [tours, setTours] = useState<Tour[]>(initialTours);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTour, setEditingTour] = useState<Tour | undefined>(undefined);

  const handleSuccess = (tour: Tour) => {
    if (editingTour) {
      setTours(tours.map((t) => (t.id === tour.id ? tour : t)));
    } else {
      setTours([...tours, { ...tour, id: `tour-${Date.now()}` }]);
    }
    setDialogOpen(false);
    setEditingTour(undefined);
  };

  const handleDelete = (tourId: string) => {
    setTours(tours.filter((t) => t.id !== tourId));
  };
  
  const handleEdit = (tour: Tour) => {
    setEditingTour(tour);
    setDialogOpen(true);
  }

  return (
    <div>
      <PageHeader title="Manage Tours">
        <Dialog
          open={dialogOpen}
          onOpenChange={(isOpen) => {
            setDialogOpen(isOpen);
            if (!isOpen) {
              setEditingTour(undefined);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Tour
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingTour ? "Edit Tour" : "Add a New Tour"}</DialogTitle>
              <DialogDescription>
                {editingTour
                  ? "Make changes to the tour details below."
                  : "Fill in the details for the new tour."}
              </DialogDescription>
            </DialogHeader>
            <TourForm tour={editingTour} onSuccess={handleSuccess} />
          </DialogContent>
        </Dialog>
      </PageHeader>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour.id} tour={tour} onEdit={handleEdit} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
