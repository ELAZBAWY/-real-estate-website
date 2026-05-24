"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, propertyTypeLabel } from "@/lib/utils";
import { PropertyType } from "@/types/property";

export type FilterState = {
  types: PropertyType[];
  location: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: string;
  minArea: string;
  maxArea: string;
  finishing: string;
  sort: string;
};

type PropertyFiltersProps = {
  filters: FilterState;
  locations: string[];
  onChange: (filters: FilterState) => void;
  onReset: () => void;
};

const propertyTypes: PropertyType[] = [
  "apartment",
  "villa",
  "townhouse",
  "office",
  "commercial",
  "land"
];

const bedroomOptions = ["1", "2", "3", "4+"];

const inputClass =
  "w-full border border-border bg-bg px-3 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

export function PropertyFilters({
  filters,
  locations,
  onChange,
  onReset
}: PropertyFiltersProps) {
  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleType = (type: PropertyType) => {
    update(
      "types",
      filters.types.includes(type)
        ? filters.types.filter((item) => item !== type)
        : [...filters.types, type]
    );
  };

  return (
    <aside className=" top-24 border border-border bg-surface p-5">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl">Filters</h2>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-muted transition-all duration-300 hover:text-gold"
        >
          <X size={14} />
          Clear
        </button>
      </div>

      <div className="space-y-6">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Property Type
          </legend>
          <div className="space-y-2">
            {propertyTypes.map((type) => (
              <label key={type} className="flex items-center gap-3 text-sm text-muted">
                <input
                  type="checkbox"
                  checked={filters.types.includes(type)}
                  onChange={() => toggleType(type)}
                  className="h-4 w-4 accent-gold"
                />
                {propertyTypeLabel(type)}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Location
          </span>
          <select
            className={inputClass}
            value={filters.location}
            onChange={(event) => update("location", event.target.value)}
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>

        <div>
          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Price Range
          </span>
          <div className="space-y-3">
            <input
              type="range"
              min={1000000}
              max={20000000}
              step={250000}
              value={filters.minPrice}
              onChange={(event) => update("minPrice", Number(event.target.value))}
              className="w-full accent-gold"
            />
            <input
              type="range"
              min={1000000}
              max={20000000}
              step={250000}
              value={filters.maxPrice}
              onChange={(event) => update("maxPrice", Number(event.target.value))}
              className="w-full accent-gold"
            />
            <div className="flex justify-between text-xs text-muted">
              <span>EGP {Math.round(filters.minPrice / 1000000)}M</span>
              <span>EGP {Math.round(filters.maxPrice / 1000000)}M</span>
            </div>
          </div>
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Bedrooms
          </span>
          <div className="grid grid-cols-4 gap-2">
            {bedroomOptions.map((option) => (
              <button
                key={option}
                onClick={() => update("bedrooms", filters.bedrooms === option ? "" : option)}
                className={cn(
                  "border border-border px-2 py-2 text-sm text-muted transition-all duration-300 hover:border-gold hover:text-gold",
                  filters.bedrooms === option && "border-gold bg-gold text-heading hover:text-heading"
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Area
          </span>
          <div className="grid grid-cols-2 gap-3">
            <input
              className={inputClass}
              placeholder="Min"
              type="number"
              value={filters.minArea}
              onChange={(event) => update("minArea", event.target.value)}
            />
            <input
              className={inputClass}
              placeholder="Max"
              type="number"
              value={filters.maxArea}
              onChange={(event) => update("maxArea", event.target.value)}
            />
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Finishing
          </span>
          <select
            className={inputClass}
            value={filters.finishing}
            onChange={(event) => update("finishing", event.target.value)}
          >
            <option value="">Any</option>
            <option value="fully">Fully Finished</option>
            <option value="semi">Semi Finished</option>
            <option value="core">Core & Shell</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Sort by
          </span>
          <select
            className={inputClass}
            value={filters.sort}
            onChange={(event) => update("sort", event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price Low to High</option>
            <option value="price-desc">Price High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </label>

        <Button className="w-full" onClick={onReset} variant="outline">
          Reset Filters
        </Button>
      </div>
    </aside>
  );
}
