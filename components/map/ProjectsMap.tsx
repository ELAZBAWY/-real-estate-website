"use client";

import L from "leaflet";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Badge } from "@/components/ui/Badge";
import { properties as allProperties } from "@/data/properties";
import { formatCompactPrice, propertyTypeLabel } from "@/lib/utils";
import { Property, PropertyType } from "@/types/property";

type ProjectsMapProps = {
  properties?: Property[];
  compact?: boolean;
};

const markerIcon = (active: boolean) =>
  L.divIcon({
    className: "",
    html: `<div style="
      width:${active ? 24 : 18}px;
      height:${active ? 24 : 18}px;
      border:2px solid #E2C97E;
      background:#C9A84C;
      box-shadow:0 0 ${active ? 26 : 16}px rgba(201,168,76,.55);
      transform:rotate(45deg);
    "></div>`,
    iconSize: active ? [24, 24] : [18, 18],
    iconAnchor: active ? [12, 12] : [9, 9]
  });

export function ProjectsMap({ properties = allProperties, compact = false }: ProjectsMapProps) {
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [activeId, setActiveId] = useState(properties[0]?.id ?? "");

  const cities = useMemo(
    () => Array.from(new Set(properties.map((property) => property.location.split(",").pop()?.trim() ?? property.location))),
    [properties]
  );

  const visibleProperties = useMemo(
    () =>
      properties.filter((property) => {
        const cityMatch = city ? property.location.includes(city) : true;
        const typeMatch = type ? property.type === type : true;
        return cityMatch && typeMatch;
      }),
    [city, properties, type]
  );

  const center = visibleProperties[0]?.coordinates ?? [30.0444, 31.2357];

  return (
    <div className={compact ? "h-full w-full" : "grid h-full min-h-screen grid-cols-1 bg-bg lg:grid-cols-[360px_1fr]"}>
      {!compact ? (
        <aside className="z-10 order-2 border-r border-border bg-surface p-5 lg:order-1">
          <div className="mb-5">
            <h1 className="font-display text-3xl">Projects Across Egypt</h1>
            <p className="mt-2 text-sm text-muted">
              Explore premium destinations by city, product type, and starting price.
            </p>
          </div>

          <div className="mb-5 grid gap-3">
            <select
              className="border border-border bg-bg px-3 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              <option value="">All Cities</option>
              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select
              className="border border-border bg-bg px-3 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold"
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option value="">All Types</option>
              {["apartment", "villa", "townhouse", "office", "commercial"].map((item) => (
                <option key={item} value={item}>
                  {propertyTypeLabel(item as PropertyType)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3 overflow-y-auto lg:max-h-[calc(100vh-240px)]">
            {visibleProperties.map((property) => (
              <button
                key={property.id}
                type="button"
                onMouseEnter={() => setActiveId(property.id)}
                onFocus={() => setActiveId(property.id)}
                className={`w-full border p-4 text-left transition-all duration-300 ${
                  activeId === property.id
                    ? "border-gold bg-gold/10"
                    : "border-border bg-bg hover:border-gold/60"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <Badge type={property.type} />
                  <span className="text-xs text-gold">{formatCompactPrice(property.price)}</span>
                </div>
                <p className="font-display text-xl">{property.compound}</p>
                <p className="text-sm text-muted">{property.location}</p>
              </button>
            ))}
          </div>
        </aside>
      ) : null}

      <div className={compact ? "h-full" : "order-1 h-[68vh] lg:order-2 lg:h-screen"}>
        <MapContainer center={center} zoom={compact ? 12 : 7} scrollWheelZoom={!compact}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          {visibleProperties.map((property) => (
            <Marker
              key={property.id}
              position={property.coordinates}
              icon={markerIcon(activeId === property.id)}
              eventHandlers={{
                mouseover: () => setActiveId(property.id),
                click: () => setActiveId(property.id)
              }}
            >
              <Popup>
                <div className="min-w-56">
                  <p className="font-display text-xl text-heading">{property.compound}</p>
                  <p className="mt-1 text-sm text-muted">{property.location}</p>
                  <p className="mt-2 text-sm text-gold">
                    {propertyTypeLabel(property.type)} from {formatCompactPrice(property.price)}
                  </p>
                  <Link
                    href={`/properties/${property.id}`}
                    className="mt-3 inline-flex border border-gold px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-all duration-300 hover:bg-gold hover:text-heading"
                  >
                    View Project
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
