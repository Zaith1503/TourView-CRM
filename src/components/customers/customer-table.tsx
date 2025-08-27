"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
import type { Customer } from "@/lib/types";
import { customers as allCustomers } from "@/lib/data";
import Image from 'next/image';
import { Badge } from "../ui/badge";

export function CustomerTable() {
  const [customers, setCustomers] = useState<Customer[]>(allCustomers);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <Input
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Travel History</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                        src={`https://i.pravatar.cc/40?u=${customer.id}`}
                        alt={customer.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                    />
                    <span className="font-medium">{customer.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="text-sm">{customer.email}</div>
                    <div className="text-xs text-muted-foreground">{customer.phone}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">
                    {customer.travelHistory.length} trips
                  </Badge>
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
                      <DropdownMenuItem onClick={() => setSelectedCustomer(customer)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Sheet open={!!selectedCustomer} onOpenChange={(isOpen) => !isOpen && setSelectedCustomer(null)}>
        <SheetContent className="sm:max-w-lg">
          {selectedCustomer && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-4">
                    <Image
                        src={`https://i.pravatar.cc/80?u=${selectedCustomer.id}`}
                        alt={selectedCustomer.name}
                        width={80}
                        height={80}
                        className="rounded-full"
                    />
                    <div>
                        <SheetTitle className="text-2xl">{selectedCustomer.name}</SheetTitle>
                        <SheetDescription>
                            {selectedCustomer.email} &bull; {selectedCustomer.phone}
                        </SheetDescription>
                    </div>
                </div>
              </SheetHeader>
              <div className="py-6 space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Preferences</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCustomer.preferences.map(pref => <Badge key={pref}>{pref}</Badge>)}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Travel History</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {selectedCustomer.travelHistory.map(trip => (
                      <li key={trip.date} className="flex justify-between">
                        <span>{trip.tourName}</span>
                        <span>{trip.date}</span>
                      </li>
                    ))}
                    {selectedCustomer.travelHistory.length === 0 && <li>No trips recorded.</li>}
                  </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">Notes</h4>
                    <p className="text-sm text-muted-foreground p-3 bg-muted rounded-md">{selectedCustomer.notes || "No notes for this customer."}</p>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
