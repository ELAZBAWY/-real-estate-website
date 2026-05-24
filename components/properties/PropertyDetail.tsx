"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Car,
  Check,
  Dumbbell,
  MapPin,
  Maximize2,
  Shield,
  Sparkles,
  Waves
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { finishingLabel, formatPrice } from "@/lib/utils";
import { Property } from "@/types/property";

const tabs = ["Overview", "Features & Amenities", "Location", "Payment Plans"];

const DetailMap = dynamic(
  () => import("@/components/map/ProjectsMap").then((module) => module.ProjectsMap),
  {
    ssr: false,
    loading: () => <div className="h-full animate-pulse bg-surface" />
  }
);

const amenityIcons: Record<string, React.ReactNode> = {
  Pool: <Waves size={18} />,
  "Private Pool": <Waves size={18} />,
  Gym: <Dumbbell size={18} />,
  Parking: <Car size={18} />,
  "Underground Parking": <Car size={18} />,
  Security: <Shield size={18} />,
  "24/7 Security": <Shield size={18} />
};

type PropertyDetailProps = {
  property: Property;
};

export function PropertyDetail({ property }: PropertyDetailProps) {
  const [activeImage, setActiveImage] = useState(property.images[0]);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const mapProperties = useMemo(() => [property], [property]);

  return (
    <div className="bg-bg pb-20 pt-28">
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_390px]">
          <div>
            <div className="relative h-[420px] overflow-hidden border border-border bg-surface md:h-[560px]">
              <Image
                src={activeImage}
                alt={property.title}
                fill
                priority
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover"
              />
              <div className="absolute left-5 top-5">
                <Badge type={property.type} />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-3">
              {property.images.slice(0, 5).map((image) => (
                <button
                  key={image}
                  onClick={() => setActiveImage(image)}
                  className="relative h-20 overflow-hidden border border-border transition-all duration-300 hover:border-gold md:h-28"
                >
                  <Image
                    src={image}
                    alt={`${property.title} thumbnail`}
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <aside className="h-fit border border-border bg-surface p-6 lg:sticky lg:top-28">
            <Badge status={property.status} />
            <h1 className="mt-4 font-display text-4xl font-semibold">
              {property.title}
            </h1>
            <p className="mt-3 flex items-center gap-2 text-muted">
              <MapPin size={18} className="text-gold" />
              {property.location}
            </p>
            <p className="mt-6 font-display text-3xl font-semibold text-gold">
              {formatPrice(property.price)}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted">
              <Spec icon={<BedDouble size={18} />} label="Bedrooms" value={property.bedrooms || "Studio"} />
              <Spec icon={<Bath size={18} />} label="Bathrooms" value={property.bathrooms} />
              <Spec icon={<Maximize2 size={18} />} label="Area" value={`${property.area} m2`} />
              <Spec icon={<Building2 size={18} />} label="Floor" value={property.floor ?? "Ground"} />
              <Spec icon={<Sparkles size={18} />} label="Finishing" value={finishingLabel(property.finishing)} />
              <Spec icon={<Calendar size={18} />} label="Delivery" value={property.deliveryYear} />
            </div>

            <div className="mt-7 grid gap-3">
              <Link
                href={`/book/${property.id}`}
                className={buttonVariants({ variant: "primary", className: "w-full" })}
              >
                Book This Unit
              </Link>
              <Link
                href="/schedule"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                Schedule a Visit
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-12 border-t border-gold/30 pt-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                  activeTab === tab
                    ? "border-gold bg-gold text-heading"
                    : "border-border text-muted hover:border-gold hover:text-gold"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {activeTab === "Overview" ? (
              <div className="max-w-3xl text-lg text-muted">
                <p>{property.description}</p>
                <p className="mt-5">
                  The residence is prepared for a premium lifestyle with careful
                  proportions, a calm arrival experience, and a payment structure
                  designed for both end users and long-horizon investors.
                </p>
              </div>
            ) : null}

            {activeTab === "Features & Amenities" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 border border-border bg-surface p-4">
                    <span className="grid h-10 w-10 place-items-center border border-gold/40 text-gold">
                      {amenityIcons[amenity] ?? <Check size={18} />}
                    </span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === "Location" ? (
              <div className="h-[440px] overflow-hidden border border-border">
                <DetailMap properties={mapProperties} compact />
              </div>
            ) : null}

            {activeTab === "Payment Plans" ? (
              <div className="overflow-x-auto border border-border">
                <table className="w-full min-w-[640px] border-collapse bg-surface text-left">
                  <thead>
                    <tr className="border-b border-border text-xs uppercase tracking-[0.16em] text-gold">
                      <th className="p-4">Plan</th>
                      <th className="p-4">Down Payment</th>
                      <th className="p-4">Installment Period</th>
                      <th className="p-4">Monthly Payment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {property.paymentPlans.map((plan) => (
                      <tr key={plan.name} className="border-b border-border text-muted">
                        <td className="p-4 text-heading">{plan.name}</td>
                        <td className="p-4">{plan.downPayment}%</td>
                        <td className="p-4">{plan.years} years</td>
                        <td className="p-4 text-gold">{formatPrice(plan.monthlyPayment)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

function Spec({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="border border-border bg-bg p-3">
      <div className="mb-2 flex items-center gap-2 text-gold">{icon}</div>
      <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-1 text-heading">{value}</p>
    </div>
  );
}
