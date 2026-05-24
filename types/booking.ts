export type BookingPaymentMethod = "cash" | "installments";

export type BookingRequest = {
  fullName: string;
  nationalId: string;
  phone: string;
  email: string;
  nationality: string;
  preferredFloor: string;
  viewPreference: "Garden" | "Pool" | "Street";
  notes?: string;
  paymentMethod: BookingPaymentMethod;
  paymentPlan?: string;
  agreement: boolean;
};

export type MeetingStatus = "pending" | "confirmed" | "cancelled";

export type MeetingRequest = {
  id: string;
  clientName: string;
  phone: string;
  email: string;
  agentId: string;
  agentName: string;
  date: string;
  time: string;
  status: MeetingStatus;
  propertyInterest: string;
  notes?: string;
};
