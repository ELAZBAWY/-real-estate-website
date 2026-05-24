"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowDown,
  Building2,
  BriefcaseBusiness,
  Home,
  KeyRound,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/Button";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { featuredProperties, properties } from "@/data/properties";
import { formatCompactPrice } from "@/lib/utils";

const MapPreview = dynamic(
  () => import("@/components/map/ProjectsMap").then((module) => module.ProjectsMap),
  {
    ssr: false,
    loading: () => <div className="h-full animate-pulse bg-surface" />
  }
);

const inputClass =
  "w-full border border-border bg-bg px-4 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

const stats = [
  { label: "Total Projects", value: 28 },
  { label: "Units Sold", value: 1850 },
  { label: "Years of Experience", value: 18 },
  { label: "Happy Clients", value: 3200 }
];

const testimonials = [
  {
    quote:
      "Aurum understood the exact balance we wanted between family privacy and investment value.",
    name: "Nour El-Din",
    type: "Villa Buyer"
  },
  {
    quote:
      "The advisory team made the process clear, calm, and impressively fast from visit to reservation.",
    name: "Farah Samir",
    type: "Apartment Buyer"
  },
  {
    quote:
      "Their commercial recommendations were disciplined and grounded in real market movement.",
    name: "Amr Khaled",
    type: "Office Investor"
  }
];

export default function HomePage() {
  const [visible, setVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const featuredMapProperties = useMemo(() => properties.slice(0, 5), []);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const counts = {
    apartment: properties.filter((property) => property.type === "apartment").length,
    villa:
      properties.filter((property) => property.type === "villa").length +
      properties.filter((property) => property.type === "townhouse").length,
    commercial:
      properties.filter((property) => property.type === "office").length +
      properties.filter((property) => property.type === "commercial").length
  };

  return (
    <div className="bg-bg">
      <section
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center px-5 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600')"
        }}
      >
        <div className="absolute inset-0 bg-white/60" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Premium Egyptian Real Estate
          </p>
          <h1 className="font-display text-5xl font-semibold leading-tight text-heading md:text-7xl lg:text-[72px]">
            Discover Exceptional Living
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-heading/80">
            Premium properties crafted for those who expect nothing but the finest
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/properties" className={buttonVariants({ variant: "primary", size: "lg" })}>
              Browse Properties
            </Link>
            <Link href="/schedule" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Schedule a Visit
            </Link>
          </div>
        </div>
        <a
          href="#quick-search"
          aria-label="Scroll to search"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-gold"
        >
          <ArrowDown />
        </a>
      </section>

      <section id="quick-search" className="border-y border-gold/30 bg-surface px-5 py-8">
        <form className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[1fr_1.1fr_1fr_1fr_0.9fr_auto] lg:px-8">
          <select className={inputClass} defaultValue="">
            <option value="">Property Type</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Townhouse</option>
            <option>Office</option>
          </select>
          <input className={inputClass} placeholder="Location" />
          <input className={inputClass} placeholder="Min Price" />
          <input className={inputClass} placeholder="Max Price" />
          <select className={inputClass} defaultValue="">
            <option value="">Bedrooms</option>
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4+</option>
          </select>
          <button className={buttonVariants({ variant: "primary" })} type="submit">
            <Search size={16} />
            Search
          </button>
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionTitle
          title="Featured Properties"
          subtitle="Hand-selected residences and investment units from our current collection."
        />
        <div className="mt-10">
          <PropertyGrid properties={featuredProperties} />
        </div>
      </section>

      <section className="surface-marble border-y border-gold/30 px-5 py-20">
        <div className="mx-auto max-w-7xl lg:px-8">
          <SectionTitle title="Property Types" subtitle="Browse by lifestyle, scale, and investment strategy." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Home,
                title: "Residential Apartments",
                description: "Elegant apartments and penthouses in serviced urban communities.",
                count: counts.apartment
              },
              {
                icon: Building2,
                title: "Villas & Townhouses",
                description: "Private homes with gardens, terraces, and family-first planning.",
                count: counts.villa
              },
              {
                icon: BriefcaseBusiness,
                title: "Commercial & Offices",
                description: "High-visibility retail and business units in strategic districts.",
                count: counts.commercial
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-border bg-surface p-6 transition-all duration-300 hover:border-gold/60">
                  <div className="mb-5 grid h-12 w-12 place-items-center border border-gold text-gold">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm text-muted">{item.description}</p>
                  <p className="mt-5 text-sm uppercase tracking-[0.16em] text-gold">
                    {item.count} units available
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle title="Our Projects Across Egypt" align="left" />
          <Link href="/map" className={buttonVariants({ variant: "outline" })}>
            Explore Full Map
          </Link>
        </div>
        <div className="h-[440px] overflow-hidden border border-border">
          <MapPreview properties={featuredMapProperties} compact />
        </div>
      </section>

      <section ref={statsRef} className="border-y border-gold/30 bg-surface px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="border border-border bg-bg p-6 text-center">
              <p className="font-display text-4xl text-gold md:text-5xl">
                {visible ? stat.value.toLocaleString("en-US") : "0"}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionTitle title="Client Testimonials" subtitle="Discreet service, thoughtful recommendations, and polished execution." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="border border-border bg-surface p-6">
              <Quote className="text-gold" size={34} />
              <p className="mt-5 text-muted">{testimonial.quote}</p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-heading">{testimonial.name}</p>
                <p className="text-sm text-gold">{testimonial.type}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-marble px-5 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center border border-gold text-gold">
            <Sparkles />
          </div>
          <h2 className="font-display text-4xl md:text-5xl">
            Ready to find your dream property?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Browse available units or schedule a private meeting with a specialist
            who knows the Egyptian luxury market deeply.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/properties" className={buttonVariants({ variant: "primary", size: "lg" })}>
              <KeyRound size={18} />
              Browse Units
            </Link>
            <Link href="/schedule" className={buttonVariants({ variant: "outline", size: "lg" })}>
              <ShieldCheck size={18} />
              Schedule Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
