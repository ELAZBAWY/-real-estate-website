"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/map", label: "Map" },
  { href: "/schedule", label: "Schedule" },
  { href: "/admin", label: "Admin" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ease-in-out",
        "border-border bg-surface/95 shadow-sm shadow-border/60 backdrop-blur"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-gold text-sm font-bold text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-heading">
            A
          </span>
          <span className="font-display text-xl font-semibold tracking-wide text-heading">
            Aurum Estates
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-semibold uppercase tracking-[0.16em] text-muted transition-all duration-300 hover:text-gold",
                pathname === link.href && "text-gold"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/schedule"
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "hidden lg:inline-flex"
          })}
        >
          Private Visit
        </Link>

        <button
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center border border-border text-gold transition-all duration-300 hover:border-gold lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-border bg-bg px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-[0.16em] text-muted transition-all duration-300 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/schedule"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Private Visit
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
