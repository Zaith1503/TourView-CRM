import { PageHeader } from "@/components/shared/page-header";
import { ScheduleCalendar } from "@/components/schedule/schedule-calendar";

export default function SchedulePage() {
  return (
    <div>
      <PageHeader title="Customer Schedule" />
      <ScheduleCalendar />
    </div>
  );
}
