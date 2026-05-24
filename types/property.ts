export type PropertyType =
  | "apartment"
  | "villa"
  | "townhouse"
  | "office"
  | "commercial"
  | "land";

export type FinishingType = "fully" | "semi" | "core";

export type PropertyStatus = "available" | "reserved" | "sold";

export type PaymentPlan = {
  name: string;
  downPayment: number;
  years: number;
  monthlyPayment: number;
};

export type Property = {
  id: string;
  title: string;
  type: Exclude<PropertyType, "land">;
  location: string;
  compound: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  floor?: number;
  finishing: FinishingType;
  deliveryYear: number;
  status: PropertyStatus;
  images: string[];
  description: string;
  amenities: string[];
  coordinates: [number, number];
  paymentPlans: PaymentPlan[];
  featured?: boolean;
};
