import { PageHeader } from "@/components/shared/page-header";
import { PqrList } from "@/components/pqr/pqr-list";

export default function PQRPage() {
  return (
    <div>
      <PageHeader title="PQR & Comments" />
      <PqrList />
    </div>
  );
}
