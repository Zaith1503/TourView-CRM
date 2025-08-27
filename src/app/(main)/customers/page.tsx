import { PageHeader } from "@/components/shared/page-header";
import { CustomerTable } from "@/components/customers/customer-table";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function CustomersPage() {
  return (
    <div>
      <PageHeader title="Customers">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Customer
        </Button>
      </PageHeader>
      <CustomerTable />
    </div>
  );
}
