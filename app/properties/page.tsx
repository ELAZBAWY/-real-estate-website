"use client";

import { Grid2X2, List, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PropertyFilters, FilterState } from "@/components/properties/PropertyFilters";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { properties } from "@/data/properties";
import { cn, propertyTypeLabel } from "@/lib/utils";

const initialFilters: FilterState = {
  types: [],
  location: "",
  minPrice: 1000000,
  maxPrice: 20000000,
  bedrooms: "",
  minArea: "",
  maxArea: "",
  finishing: "",
  sort: "featured"
};

const pageSize = 12;

export default function PropertiesPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timeout = window.setTimeout(() => setLoading(false), 260);
    return () => window.clearTimeout(timeout);
  }, [filters, view]);

  const locations = useMemo(
    () => Array.from(new Set(properties.map((property) => property.location))).sort(),
    []
  );

  const filtered = useMemo(() => {
    const minArea = Number(filters.minArea || 0);
    const maxArea = Number(filters.maxArea || Number.MAX_SAFE_INTEGER);
    const results = properties.filter((property) => {
      const typeMatch = filters.types.length ? filters.types.includes(property.type) : true;
      const locationMatch = filters.location ? property.location === filters.location : true;
      const priceMatch = property.price >= filters.minPrice && property.price <= filters.maxPrice;
      const bedroomMatch = filters.bedrooms
        ? filters.bedrooms === "4+"
          ? property.bedrooms >= 4
          : property.bedrooms === Number(filters.bedrooms)
        : true;
      const areaMatch = property.area >= minArea && property.area <= maxArea;
      const finishingMatch = filters.finishing ? property.finishing === filters.finishing : true;
      return typeMatch && locationMatch && priceMatch && bedroomMatch && areaMatch && finishingMatch;
    });

    return results.sort((a, b) => {
      if (filters.sort === "price-asc") return a.price - b.price;
      if (filters.sort === "price-desc") return b.price - a.price;
      if (filters.sort === "newest") return b.deliveryYear - a.deliveryYear;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const activeTags = [
    ...filters.types.map((type) => ({ label: propertyTypeLabel(type), action: () => setFilters({ ...filters, types: filters.types.filter((item) => item !== type) }) })),
    filters.location ? { label: filters.location, action: () => setFilters({ ...filters, location: "" }) } : null,
    filters.bedrooms ? { label: `${filters.bedrooms} bedrooms`, action: () => setFilters({ ...filters, bedrooms: "" }) } : null,
    filters.finishing ? { label: filters.finishing, action: () => setFilters({ ...filters, finishing: "" }) } : null
  ].filter(Boolean) as { label: string; action: () => void }[];

  return (
    <div className="bg-bg px-5 pb-20 pt-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title="Browse Properties"
          subtitle="Filter available units by type, location, price, finishing, and delivery profile."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[300px_1fr]">
          <PropertyFilters
            filters={filters}
            locations={locations}
            onChange={setFilters}
            onReset={() => setFilters(initialFilters)}
          />

          <section>
            <div className="mb-5 flex flex-col gap-4 border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-muted">
                  Showing {paginated.length} of {filtered.length} properties
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeTags.map((tag) => (
                    <button
                      key={tag.label}
                      onClick={tag.action}
                      className="inline-flex items-center gap-2 border border-gold/40 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-gold"
                    >
                      {tag.label}
                      <X size={13} />
                    </button>
                  ))}
                  {!activeTags.length ? <Badge>All Units</Badge> : null}
                </div>
              </div>

              <div className="flex gap-2">
                {[
                  { key: "grid", icon: Grid2X2, label: "Grid view" },
                  { key: "list", icon: List, label: "List view" }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      aria-label={item.label}
                      onClick={() => setView(item.key as "grid" | "list")}
                      className={cn(
                        "grid h-11 w-11 place-items-center border transition-all duration-300",
                        view === item.key
                          ? "border-gold bg-gold text-heading"
                          : "border-border text-muted hover:border-gold hover:text-gold"
                      )}
                    >
                      <Icon size={18} />
                    </button>
                  );
                })}
              </div>
            </div>

            {loading ? <SkeletonGrid /> : <PropertyGrid properties={paginated} layout={view} />}

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                className="border border-border px-4 py-2 text-sm text-muted transition-all duration-300 hover:border-gold hover:text-gold disabled:opacity-40"
                disabled={page === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                Previous
              </button>
              <span className="text-sm text-muted">
                Page {page} of {totalPages}
              </span>
              <button
                className="border border-border px-4 py-2 text-sm text-muted transition-all duration-300 hover:border-gold hover:text-gold disabled:opacity-40"
                disabled={page === totalPages}
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              >
                Next
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-[460px] animate-pulse border border-border bg-surface">
          <div className="h-60 bg-marble" />
          <div className="space-y-4 p-5">
            <div className="h-5 w-2/3 bg-border" />
            <div className="h-4 w-1/2 bg-border" />
            <div className="h-10 bg-border" />
          </div>
        </div>
      ))}
    </div>
  );
}
