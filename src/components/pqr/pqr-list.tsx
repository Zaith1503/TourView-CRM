"use client";

import { useState } from "react";
import { pqr as allPqr, customers } from "@/lib/data";
import { PqrCard } from "./pqr-card";

export function PqrList() {
  const [pqrItems] = useState(allPqr);

  return (
    <div className="space-y-4">
      {pqrItems.map((pqr) => {
        const customer = customers.find((c) => c.id === pqr.customerId);
        return <PqrCard key={pqr.id} pqr={pqr} customer={customer} />;
      })}
    </div>
  );
}
