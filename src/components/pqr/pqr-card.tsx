"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StarRating } from "@/components/pqr/star-rating";
import type { PQR, Customer } from "@/lib/types";
import { format } from "date-fns";

type PqrCardProps = {
  pqr: PQR;
  customer?: Customer;
};

export function PqrCard({ pqr, customer }: PqrCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar>
          <AvatarImage src={customer?.avatar} alt={customer?.name} />
          <AvatarFallback>{customer ? getInitials(customer.name) : 'U'}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{customer?.name || "Anonymous"}</p>
          <p className="text-xs text-muted-foreground">
            {format(pqr.date, "PPP")}
          </p>
        </div>
        <StarRating rating={pqr.rating} />
      </CardHeader>
      <CardContent>
        <h3 className="font-semibold mb-2">{pqr.subject}</h3>
        <p className="text-sm text-muted-foreground">{pqr.comment}</p>
      </CardContent>
    </Card>
  );
}
