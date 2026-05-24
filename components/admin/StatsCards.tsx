import { CalendarDays, CheckCircle2, Clock, Home } from "lucide-react";

type StatsCardsProps = {
  totalUnits: number;
  activeListings: number;
  pendingBookings: number;
  meetingsToday: number;
};

export function StatsCards({
  totalUnits,
  activeListings,
  pendingBookings,
  meetingsToday
}: StatsCardsProps) {
  const cards = [
    { label: "Total Units", value: totalUnits, icon: Home },
    { label: "Active Listings", value: activeListings, icon: CheckCircle2 },
    { label: "Pending Bookings", value: pendingBookings, icon: Clock },
    { label: "Meetings Today", value: meetingsToday, icon: CalendarDays }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="border border-border bg-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{card.label}</p>
              <Icon className="text-gold" size={20} />
            </div>
            <p className="font-display text-4xl text-heading">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}
