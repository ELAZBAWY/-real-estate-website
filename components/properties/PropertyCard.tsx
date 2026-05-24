import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, MapPin, Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/utils";
import { Property } from "@/types/property";

type PropertyCardProps = {
  property: Property;
  layout?: "grid" | "list";
};

export function PropertyCard({ property, layout = "grid" }: PropertyCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden border border-border bg-surface transition-all duration-300 ease-in-out hover:border-gold/60 hover:shadow-gold",
        layout === "list" && "grid md:grid-cols-[320px_1fr]"
      )}
    >
      <div className={cn("relative h-64", layout === "list" && "md:h-full")}>
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes={layout === "list" ? "(min-width: 768px) 320px, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-heading/55 via-heading/10 to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge type={property.type} />
        </div>
        {property.featured ? (
          <div className="absolute right-4 top-4">
            <Badge>Featured</Badge>
          </div>
        ) : null}
      </div>

      <div className="flex h-fll flex-col p-5">
        <div className="mb-4">
          <h3 className="font-display text-2xl font-semibold text-heading">
            {property.title}
          </h3>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} className="text-gold" />
            {property.location}
          </p>
        </div>

        <p className="mb-5 font-display text-2xl font-semibold text-gold">
          {formatPrice(property.price)}
        </p>

        <div className="mb-6 grid grid-cols-3 gap-3 border-y border-border py-4 text-sm text-muted">
          <span className="flex items-center gap-2">
            <BedDouble size={16} className="text-gold" />
            {property.bedrooms || "Studio"}
          </span>
          <span className="flex items-center gap-2">
            <Bath size={16} className="text-gold" />
            {property.bathrooms}
          </span>
          <span className="flex items-center gap-2">
            <Maximize2 size={16} className="text-gold" />
            {property.area} m2
          </span>
        </div>

        <Link
          href={`/properties/${property.id}`}
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "mt-auto w-full"
          })}
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
