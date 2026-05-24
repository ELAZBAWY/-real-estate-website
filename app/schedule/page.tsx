import { MeetingScheduler } from "@/components/booking/MeetingScheduler";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-bg px-5 pb-20 pt-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title="Schedule a Meeting"
          subtitle="Choose a specialist, preferred date, and private visit time."
        />
        <div className="mt-10">
          <MeetingScheduler />
        </div>
      </div>
    </div>
  );
}
