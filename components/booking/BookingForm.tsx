"use client";

import Link from "next/link";
import { CheckCircle2, CreditCard, FileText, User } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { finishingLabel, formatPrice } from "@/lib/utils";
import { Property } from "@/types/property";

const bookingSchema = z
  .object({
    fullName: z.string().min(2, "Full name is required"),
    nationalId: z.string().min(10, "National ID must be at least 10 characters"),
    phone: z.string().min(8, "Phone number is required"),
    email: z.string().email("Enter a valid email"),
    nationality: z.string().min(2, "Nationality is required"),
    preferredFloor: z.string().min(1, "Choose a preferred floor"),
    viewPreference: z.enum(["Garden", "Pool", "Street"]),
    notes: z.string().optional(),
    paymentMethod: z.enum(["cash", "installments"]),
    paymentPlan: z.string().optional(),
    agreement: z.boolean().refine((value) => value, "Agreement is required")
  })
  .superRefine((data, context) => {
    if (data.paymentMethod === "installments" && !data.paymentPlan) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["paymentPlan"],
        message: "Choose a payment plan"
      });
    }
  });

type BookingFormValues = z.infer<typeof bookingSchema>;

const inputClass =
  "w-full border border-border bg-bg px-4 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

const steps = [
  { label: "Personal Info", icon: User },
  { label: "Unit Selection", icon: FileText },
  { label: "Payment Method", icon: CreditCard }
];

type BookingFormProps = {
  property: Property;
};

export function BookingForm({ property }: BookingFormProps) {
  const [step, setStep] = useState(0);
  const [reference, setReference] = useState("");
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors }
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      viewPreference: "Garden",
      paymentMethod: "cash",
      agreement: false
    }
  });

  const paymentMethod = watch("paymentMethod");
  const paymentPlan = watch("paymentPlan");
  const selectedPlan = useMemo(
    () => property.paymentPlans.find((plan) => plan.name === paymentPlan),
    [paymentPlan, property.paymentPlans]
  );

  const nextStep = async () => {
    const fields: (keyof BookingFormValues)[][] = [
      ["fullName", "nationalId", "phone", "email", "nationality"],
      ["preferredFloor", "viewPreference"]
    ];
    const valid = await trigger(fields[step]);
    if (valid) {
      setStep((value) => value + 1);
    }
  };

  const onSubmit = () => {
    setReference(`AUR-${Date.now().toString().slice(-6)}`);
  };

  if (reference) {
    return (
      <div className="min-h-screen bg-bg px-5 pt-32">
        <div className="mx-auto max-w-2xl border border-gold/40 bg-surface p-8 text-center shadow-gold">
          <CheckCircle2 className="mx-auto text-gold" size={64} />
          <h1 className="mt-6 font-display text-4xl">Reservation Submitted</h1>
          <p className="mt-3 text-muted">
            Your unit reservation request has been received. A sales advisor
            will contact you to confirm the next steps.
          </p>
          <div className="mx-auto mt-6 max-w-sm border border-border bg-bg p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">Booking Reference</p>
            <p className="mt-2 font-display text-3xl text-gold">{reference}</p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button className={buttonVariants({ variant: "primary" })}>
              Download Confirmation
            </button>
            <Link href="/properties" className={buttonVariants({ variant: "outline" })}>
              Browse More Units
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg px-5 pb-20 pt-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Badge type={property.type} />
          <h1 className="mt-4 font-display text-4xl md:text-5xl">
            Reserve {property.title}
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Complete the reservation steps below. The form is mocked for now and
            prepared for API submission.
          </p>
        </div>

        <div className="mb-8 grid gap-3 md:grid-cols-3">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`border p-4 transition-all duration-300 ${
                  index <= step ? "border-gold bg-gold/10" : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center border border-gold text-gold">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-muted">
                      Step {index + 1}
                    </p>
                    <p className="font-semibold">{item.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="border border-border bg-surface p-6">
          {step === 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Full Name" error={errors.fullName?.message}>
                <input className={inputClass} {...register("fullName")} />
              </Field>
              <Field label="National ID" error={errors.nationalId?.message}>
                <input className={inputClass} {...register("nationalId")} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <input className={inputClass} {...register("phone")} />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input className={inputClass} type="email" {...register("email")} />
              </Field>
              <Field label="Nationality" error={errors.nationality?.message}>
                <input className={inputClass} {...register("nationality")} />
              </Field>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
              <div className="border border-border bg-bg p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">Selected Unit</p>
                <h2 className="mt-2 font-display text-3xl">{property.title}</h2>
                <p className="mt-2 text-gold">{formatPrice(property.price)}</p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-muted">
                  <span>{property.bedrooms || "Studio"} bedrooms</span>
                  <span>{property.bathrooms} bathrooms</span>
                  <span>{property.area} m2</span>
                  <span>{finishingLabel(property.finishing)}</span>
                </div>
              </div>
              <div className="grid gap-5">
                <Field label="Preferred Floor" error={errors.preferredFloor?.message}>
                  <select className={inputClass} {...register("preferredFloor")}>
                    <option value="">Choose floor</option>
                    <option value="low">Low floor</option>
                    <option value="middle">Middle floor</option>
                    <option value="high">High floor</option>
                  </select>
                </Field>
                <Field label="Unit View Preference" error={errors.viewPreference?.message}>
                  <select className={inputClass} {...register("viewPreference")}>
                    <option value="Garden">Garden</option>
                    <option value="Pool">Pool</option>
                    <option value="Street">Street</option>
                  </select>
                </Field>
                <Field label="Notes">
                  <textarea className={`${inputClass} min-h-32`} {...register("notes")} />
                </Field>
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-6">
              <Field label="Payment Method" error={errors.paymentMethod?.message}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {["cash", "installments"].map((method) => (
                    <label
                      key={method}
                      className="flex items-center gap-3 border border-border bg-bg p-4 text-sm uppercase tracking-[0.14em] text-muted"
                    >
                      <input
                        type="radio"
                        value={method}
                        className="accent-gold"
                        {...register("paymentMethod")}
                      />
                      {method}
                    </label>
                  ))}
                </div>
              </Field>

              {paymentMethod === "installments" ? (
                <Field label="Installment Plan" error={errors.paymentPlan?.message}>
                  <select className={inputClass} {...register("paymentPlan")}>
                    <option value="">Choose plan</option>
                    {property.paymentPlans.map((plan) => (
                      <option key={plan.name} value={plan.name}>
                        {plan.name}
                      </option>
                    ))}
                  </select>
                </Field>
              ) : null}

              <div className="border border-gold/30 bg-bg p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">
                  Monthly Payment
                </p>
                <p className="mt-2 font-display text-3xl text-gold">
                  {paymentMethod === "installments" && selectedPlan
                    ? formatPrice(selectedPlan.monthlyPayment)
                    : "Cash payment"}
                </p>
              </div>

              <label className="flex items-start gap-3 text-sm text-muted">
                <input type="checkbox" className="mt-1 accent-gold" {...register("agreement")} />
                I agree that Aurum Estates may contact me to verify this
                reservation and payment preference.
              </label>
              {errors.agreement ? (
                <p className="text-sm text-red-700">{errors.agreement.message}</p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              disabled={step === 0}
            >
              Back
            </Button>
            {step < 2 ? (
              <Button type="button" onClick={nextStep}>
                Continue
              </Button>
            ) : (
              <Button type="submit">Submit Reservation</Button>
            )}
          </div>
        </form>
      </div>
    </div>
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
