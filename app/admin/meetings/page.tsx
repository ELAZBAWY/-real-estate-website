"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { MeetingsTable } from "@/components/admin/MeetingsTable";

export default function AdminMeetingsPage() {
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

  return (
    <div className="bg-bg pt-20 lg:grid lg:grid-cols-[280px_1fr]">
      <AdminSidebar />
      <section className="min-h-screen px-5 py-8 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Admin Dashboard</p>
          <h1 className="font-display text-4xl">Manage Meetings</h1>
        </div>
        <MeetingsTable />
      </section>
    </div>
  );
}
