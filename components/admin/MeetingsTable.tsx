"use client";

import { Eye, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { meetings as seedMeetings } from "@/data/meetings";
import { MeetingRequest, MeetingStatus } from "@/types/booking";

const inputClass =
  "w-full border border-border bg-bg px-3 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

export function MeetingsTable() {
  const [meetings, setMeetings] = useState(seedMeetings);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const filteredMeetings = useMemo(
    () =>
      meetings.filter((meeting) => {
        const queryMatch =
          meeting.clientName.toLowerCase().includes(query.toLowerCase()) ||
          meeting.phone.includes(query) ||
          meeting.agentName.toLowerCase().includes(query.toLowerCase());
        const statusMatch = status ? meeting.status === status : true;
        const fromMatch = from ? meeting.date >= from : true;
        const toMatch = to ? meeting.date <= to : true;
        return queryMatch && statusMatch && fromMatch && toMatch;
      }),
    [from, meetings, query, status, to]
  );

  const setMeetingStatus = (id: string, nextStatus: MeetingStatus) => {
    setMeetings((current) =>
      current.map((meeting) =>
        meeting.id === id ? { ...meeting, status: nextStatus } : meeting
      )
    );
  };

  const viewDetails = (meeting: MeetingRequest) => {
    window.alert(
      `${meeting.clientName}\n${meeting.phone}\n${meeting.email}\n${meeting.propertyInterest}\n${meeting.notes ?? ""}`
    );
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-3 border border-border bg-surface p-4 md:grid-cols-[1fr_170px_170px_170px]">
        <label className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
          <input
            className={`${inputClass} pl-10`}
            placeholder="Search meetings"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select
          className={inputClass}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input className={inputClass} type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
        <input className={inputClass} type="date" value={to} onChange={(event) => setTo(event.target.value)} />
      </div>

      <div className="overflow-x-auto border border-border">
        <table className="w-full min-w-[920px] border-collapse bg-surface text-left">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-[0.16em] text-gold">
              <th className="p-4">Client Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Agent</th>
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMeetings.map((meeting) => (
              <tr key={meeting.id} className="border-b border-border text-sm text-muted">
                <td className="p-4 font-semibold text-heading">{meeting.clientName}</td>
                <td className="p-4">{meeting.phone}</td>
                <td className="p-4">{meeting.agentName}</td>
                <td className="p-4">{meeting.date}</td>
                <td className="p-4">{meeting.time}</td>
                <td className="p-4">
                  <StatusBadge status={meeting.status} />
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" onClick={() => setMeetingStatus(meeting.id, "confirmed")}>
                      Confirm
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setMeetingStatus(meeting.id, "cancelled")}>
                      Cancel
                    </Button>
                    <button
                      aria-label="View details"
                      onClick={() => viewDetails(meeting)}
                      className="grid h-9 w-9 place-items-center border border-border text-muted transition-all duration-300 hover:border-gold hover:text-gold"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: MeetingStatus }) {
  if (status === "confirmed") {
    return <Badge status="available">Confirmed</Badge>;
  }
  if (status === "cancelled") {
    return <Badge status="sold">Cancelled</Badge>;
  }
  return <Badge status="reserved">Pending</Badge>;
}
