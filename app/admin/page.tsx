"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { StatsCards } from "@/components/admin/StatsCards";
import { buttonVariants } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { meetings } from "@/data/meetings";
import { properties } from "@/data/properties";
import { formatPrice } from "@/lib/utils";

export default function AdminOverviewPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("admin_token")) {
      router.replace("/admin/login");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return <div className="min-h-screen bg-bg pt-28" />;
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-bg pt-20 lg:grid lg:grid-cols-[280px_1fr]">
      <AdminSidebar />
      <section className="min-h-screen px-5 py-8 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Admin Dashboard</p>
            <h1 className="font-display text-4xl">Overview</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/units" className={buttonVariants({ variant: "primary" })}>
              Add Unit
            </Link>
            <Link href="/admin/meetings" className={buttonVariants({ variant: "outline" })}>
              View All Meetings
            </Link>
          </div>
        </div>

        <StatsCards
          totalUnits={properties.length}
          activeListings={properties.filter((property) => property.status === "available").length}
          pendingBookings={6}
          meetingsToday={meetings.filter((meeting) => meeting.date === today).length}
        />

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Panel title="Recent Bookings">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.14em] text-gold">
                <tr>
                  <th className="border-b border-border p-3">Unit</th>
                  <th className="border-b border-border p-3">Price</th>
                  <th className="border-b border-border p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {properties.slice(0, 5).map((property) => (
                  <tr key={property.id} className="text-muted">
                    <td className="border-b border-border p-3 text-heading">{property.title}</td>
                    <td className="border-b border-border p-3 text-gold">{formatPrice(property.price)}</td>
                    <td className="border-b border-border p-3">
                      <Badge status={property.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>

          <Panel title="Recent Meeting Requests">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.14em] text-gold">
                <tr>
                  <th className="border-b border-border p-3">Client</th>
                  <th className="border-b border-border p-3">Agent</th>
                  <th className="border-b border-border p-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {meetings.slice(0, 5).map((meeting) => (
                  <tr key={meeting.id} className="text-muted">
                    <td className="border-b border-border p-3 text-heading">{meeting.clientName}</td>
                    <td className="border-b border-border p-3">{meeting.agentName}</td>
                    <td className="border-b border-border p-3 text-gold">
                      {meeting.date} {meeting.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </section>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden border border-border bg-surface">
      <div className="border-b border-border p-5">
        <h2 className="font-display text-2xl">{title}</h2>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}
