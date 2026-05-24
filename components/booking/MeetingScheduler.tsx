"use client";

import Image from "next/image";
import { CalendarCheck, Clock, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { agents } from "@/data/agents";
import { properties } from "@/data/properties";
import { cn } from "@/lib/utils";

const meetingSchema = z.object({
  agentId: z.string().min(1, "Choose an agent"),
  date: z.string().min(1, "Choose a date"),
  time: z.string().min(1, "Choose a time"),
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(8, "Phone is required"),
  email: z.string().email("Enter a valid email"),
  propertyInterest: z.string().min(1, "Choose a property"),
  notes: z.string().optional()
});

type MeetingFormValues = z.infer<typeof meetingSchema>;

const inputClass =
  "w-full border border-border bg-bg px-4 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

export function MeetingScheduler() {
  const [confirmed, setConfirmed] = useState<MeetingFormValues | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<MeetingFormValues>({
    resolver: zodResolver(meetingSchema),
    defaultValues: {
      agentId: "",
      time: ""
    }
  });

  const selectedAgentId = watch("agentId");
  const selectedTime = watch("time");
  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === selectedAgentId),
    [selectedAgentId]
  );
  const today = new Date().toISOString().split("T")[0];

  if (confirmed) {
    const agent = agents.find((item) => item.id === confirmed.agentId);
    return (
      <div className="mx-auto max-w-3xl border border-gold/40 bg-surface p-8 text-center shadow-gold">
        <CalendarCheck className="mx-auto text-gold" size={64} />
        <h1 className="mt-6 font-display text-4xl">Meeting Scheduled</h1>
        <p className="mt-3 text-muted">
          Your private visit request has been received.
        </p>
        {agent ? (
          <div className="mx-auto mt-6 flex max-w-md items-center gap-4 border border-border bg-bg p-4 text-left">
            <Image
              src={agent.photo}
              alt={agent.name}
              width={120}
              height={120}
              className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-gold md:h-[120px] md:w-[120px]"
            />
            <div>
              <p className="font-semibold text-heading">{agent.name}</p>
              <p className="text-sm text-muted">{agent.specialty}</p>
              <p className="mt-2 text-sm text-gold">
                {confirmed.date} at {confirmed.time}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit((values) => setConfirmed(values))} className="grid gap-8">
      <section>
        <div className="mb-5 flex items-center gap-3">
          <UserRound className="text-gold" />
          <h2 className="font-display text-3xl">Select Agent</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={() => setValue("agentId", agent.id, { shouldValidate: true })}
              className={cn(
                "border bg-surface p-4 text-left transition-all duration-300 hover:border-gold",
                selectedAgentId === agent.id ? "border-gold shadow-gold" : "border-border"
              )}
            >
              <Image
                src={agent.photo}
                alt={agent.name}
                width={120}
                height={120}
                className="mb-4 h-20 w-20 rounded-full object-cover ring-2 ring-gold md:h-[120px] md:w-[120px]"
              />
              <h3 className="font-display text-2xl">{agent.name}</h3>
              <p className="text-sm text-gold">{agent.specialty}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">
                {agent.availableDays.join(" / ")}
              </p>
            </button>
          ))}
        </div>
        {errors.agentId ? <p className="mt-2 text-sm text-red-700">{errors.agentId.message}</p> : null}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="border border-border bg-surface p-5">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Preferred Date
            </span>
            <input type="date" min={today} className={inputClass} {...register("date")} />
          </label>
          {errors.date ? <p className="mt-2 text-sm text-red-700">{errors.date.message}</p> : null}
        </div>

        <div className="border border-border bg-surface p-5">
          <div className="mb-3 flex items-center gap-2 text-gold">
            <Clock size={18} />
            <span className="text-sm font-semibold uppercase tracking-[0.16em]">
              Time Slot
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(selectedAgent?.timeSlots ?? ["10:00 AM", "12:00 PM", "03:00 PM", "05:00 PM"]).map(
              (slot, index) => {
                const unavailable = index === 2 && selectedAgent?.id === "agent-karim";
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={unavailable}
                    onClick={() => setValue("time", slot, { shouldValidate: true })}
                    className={cn(
                      "border px-3 py-3 text-sm transition-all duration-300",
                      unavailable
                        ? "cursor-not-allowed border-border text-muted/40"
                        : "border-border text-muted hover:border-gold hover:text-gold",
                      selectedTime === slot && "border-gold bg-gold text-heading hover:text-heading"
                    )}
                  >
                    {slot}
                  </button>
                );
              }
            )}
          </div>
          {errors.time ? <p className="mt-2 text-sm text-red-700">{errors.time.message}</p> : null}
        </div>
      </section>

      <section className="grid gap-5 border border-border bg-surface p-6 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input className={inputClass} {...register("name")} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className={inputClass} {...register("phone")} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input className={inputClass} type="email" {...register("email")} />
        </Field>
        <Field label="Property Interest" error={errors.propertyInterest?.message}>
          <select className={inputClass} {...register("propertyInterest")}>
            <option value="">Choose property</option>
            {properties.map((property) => (
              <option key={property.id} value={property.title}>
                {property.title}
              </option>
            ))}
          </select>
        </Field>
        <div className="md:col-span-2">
          <Field label="Notes">
            <textarea className={`${inputClass} min-h-32`} {...register("notes")} />
          </Field>
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="submit" size="lg">
          Confirm Meeting
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
        {label}
      </span>
      {children}
      {error ? <span className="mt-2 block text-sm text-red-700">{error}</span> : null}
    </label>
  );
}
