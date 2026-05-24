import { MeetingRequest } from "@/types/booking";

export const meetingSlots = [
  "09:30 AM",
  "10:00 AM",
  "11:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM"
];

export const meetings: MeetingRequest[] = [
  {
    id: "mtg-1001",
    clientName: "Nadine Atef",
    phone: "+20 100 245 8891",
    email: "nadine@example.com",
    agentId: "agent-laila",
    agentName: "Laila Hassan",
    date: "2026-05-24",
    time: "11:30 AM",
    status: "pending",
    propertyInterest: "Aurum Residence A1",
    notes: "Prefers a garden-facing unit."
  },
  {
    id: "mtg-1002",
    clientName: "Youssef Tarek",
    phone: "+20 111 673 2044",
    email: "youssef@example.com",
    agentId: "agent-karim",
    agentName: "Karim Nassar",
    date: "2026-05-24",
    time: "02:00 PM",
    status: "confirmed",
    propertyInterest: "Royal Villa V7"
  },
  {
    id: "mtg-1003",
    clientName: "Salma Fathy",
    phone: "+20 122 341 7780",
    email: "salma@example.com",
    agentId: "agent-mariam",
    agentName: "Mariam Fouad",
    date: "2026-05-25",
    time: "04:00 PM",
    status: "pending",
    propertyInterest: "Nile View Office 18"
  },
  {
    id: "mtg-1004",
    clientName: "Hany Adel",
    phone: "+20 101 998 3321",
    email: "hany@example.com",
    agentId: "agent-omar",
    agentName: "Omar Salem",
    date: "2026-05-26",
    time: "01:30 PM",
    status: "cancelled",
    propertyInterest: "Gouna Chalet C5"
  },
  {
    id: "mtg-1005",
    clientName: "Farida Mansour",
    phone: "+20 120 344 9100",
    email: "farida@example.com",
    agentId: "agent-laila",
    agentName: "Laila Hassan",
    date: "2026-05-23",
    time: "10:00 AM",
    status: "confirmed",
    propertyInterest: "Maadi Garden A6"
  }
];
