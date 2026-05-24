import { Agent } from "@/types/agent";

export const agents: Agent[] = [
  {
    id: "agent-laila",
    name: "Laila Hassan",
    photo: "/agents/agent-1.jpg",
    specialty: "New Cairo Residences",
    availableDays: ["Monday", "Tuesday", "Wednesday"],
    timeSlots: ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM"]
  },
  {
    id: "agent-karim",
    name: "Karim Nassar",
    photo: "/agents/agent-2.jpg",
    specialty: "Villas and Townhouses",
    availableDays: ["Sunday", "Tuesday", "Thursday"],
    timeSlots: ["09:30 AM", "12:00 PM", "02:00 PM", "05:00 PM"]
  },
  {
    id: "agent-mariam",
    name: "Mariam Fouad",
    photo: "/agents/agent-3.jpg",
    specialty: "Commercial Investments",
    availableDays: ["Monday", "Wednesday", "Thursday"],
    timeSlots: ["10:30 AM", "12:30 PM", "04:00 PM", "06:00 PM"]
  },
  {
    id: "agent-omar",
    name: "Omar Salem",
    photo: "/agents/agent-4.jpg",
    specialty: "Coastal Properties",
    availableDays: ["Sunday", "Monday", "Wednesday"],
    timeSlots: ["11:00 AM", "01:30 PM", "03:00 PM", "05:30 PM"]
  }
];
