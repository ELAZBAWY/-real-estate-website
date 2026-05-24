import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking/BookingForm";
import { properties } from "@/data/properties";

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export default function BookUnitPage({ params }: { params: { id: string } }) {
  const property = properties.find((item) => item.id === params.id);

  if (!property) {
    notFound();
  }

  return <BookingForm property={property} />;
}
