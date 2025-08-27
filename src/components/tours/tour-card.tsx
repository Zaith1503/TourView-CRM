"use client";

import Image from "next/image";
import type { Tour } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Calendar, Users, DollarSign } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { TourForm } from "./tour-form";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function TourCard({ tour }: { tour: Tour }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleDelete = () => {
    toast({
        title: "Tour Deleted",
        description: `The tour "${tour.name}" has been deleted.`,
        variant: "destructive"
    });
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={tour.image}
            alt={tour.name}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
            data-ai-hint={tour.dataAiHint}
          />
        </div>
        <div className="p-6">
          <CardTitle>{tour.name}</CardTitle>
          <CardDescription>{tour.location}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{tour.description}</p>
        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-primary" />
            <span>{tour.price}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <span>{tour.capacity}</span>
          </div>
          <div className="flex items-center gap-2 col-span-3">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{tour.schedule}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Pencil className="mr-2 h-4 w-4" /> Edit
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Tour</DialogTitle>
              <DialogDescription>
                Make changes to the tour details below.
              </DialogDescription>
            </DialogHeader>
            <TourForm tour={tour} onSuccess={() => setDialogOpen(false)} />
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm">
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                tour "{tour.name}".
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
