import { notFound } from "next/navigation";
import { PropertyDetail } from "@/components/properties/PropertyDetail";
import { properties } from "@/data/properties";

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find((item) => item.id === params.id);

  if (!property) {
    notFound();
  }

  return <PropertyDetail property={property} />;
}
