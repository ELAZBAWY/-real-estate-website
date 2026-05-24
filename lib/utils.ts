import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { FinishingType, PropertyStatus, PropertyType } from "@/types/property";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0
  }).format(price);
}

export function formatCompactPrice(price: number) {
  if (price >= 1_000_000) {
    return `EGP ${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1)}M`;
  }

  return formatPrice(price);
}

export function propertyTypeLabel(type: PropertyType) {
  const labels: Record<PropertyType, string> = {
    apartment: "Apartment",
    villa: "Villa",
    townhouse: "Townhouse",
    office: "Office",
    commercial: "Commercial",
    land: "Land"
  };

  return labels[type];
}

export function finishingLabel(finishing: FinishingType) {
  const labels: Record<FinishingType, string> = {
    fully: "Fully Finished",
    semi: "Semi Finished",
    core: "Core & Shell"
  };

  return labels[finishing];
}

export function statusLabel(status: PropertyStatus) {
  const labels: Record<PropertyStatus, string> = {
    available: "Available",
    reserved: "Reserved",
    sold: "Sold"
  };

  return labels[status];
}
