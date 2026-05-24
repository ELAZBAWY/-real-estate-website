import { PropertyCard } from "@/components/properties/PropertyCard";
import { Property } from "@/types/property";

type PropertyGridProps = {
  properties: Property[];
  layout?: "grid" | "list";
};

export function PropertyGrid({ properties, layout = "grid" }: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="border border-border bg-surface p-8 text-center text-muted">
        No properties match the selected filters.
      </div>
    );
  }

  return (
    <div
      className={
        layout === "grid"
          ? "grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          : "grid gap-6"
      }
    >
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} layout={layout} />
      ))}
    </div>
  );
}
