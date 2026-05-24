import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/map", label: "Project Map" },
  { href: "/schedule", label: "Schedule a Visit" },
  { href: "/admin", label: "Admin" }
];

const propertyTypes = ["Apartments", "Villas", "Townhouses", "Offices"];

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center border border-gold text-sm font-bold text-gold">
              A
            </span>
            <span className="font-display text-2xl font-semibold">Aurum Estates</span>
          </div>
          <p className="text-sm text-muted">
            Premium Egyptian real estate curated for families, investors, and
            private clients who expect disciplined service.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl text-heading">Quick Links</h3>
          <div className="flex flex-col gap-2">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-all duration-300 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl text-heading">Property Types</h3>
          <div className="flex flex-col gap-2">
            {propertyTypes.map((type) => (
              <Link
                key={type}
                href="/properties"
                className="text-sm text-muted transition-all duration-300 hover:text-gold"
              >
                {type}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl text-heading">Contact</h3>
          <div className="space-y-3 text-sm text-muted">
            <p className="flex items-center gap-3">
              <MapPin size={16} className="text-gold" />
              New Cairo, Egypt
            </p>
            <p className="flex items-center gap-3">
              <Phone size={16} className="text-gold" />
              +20 100 800 9000
            </p>
            <p className="flex items-center gap-3">
              <Mail size={16} className="text-gold" />
              concierge@aurumestates.eg
            </p>
          </div>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social channel"
                className="grid h-9 w-9 place-items-center border border-border text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-heading"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border px-5 py-5 text-center text-xs uppercase tracking-[0.18em] text-muted">
        Copyright 2026 Aurum Estates. All rights reserved.
      </div>
    </footer>
  );
}
