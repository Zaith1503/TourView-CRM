import { PageHeader } from "@/components/shared/page-header";

export default function ExpensesPage() {
  return (
    <div>
      <PageHeader title="Gastos" />
      <div className="p-4 bg-muted rounded-lg">
        <p>El contenido de la página de gastos va aquí.</p>
      </div>
    </div>
  );
}
