"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, CalendarDays, Home, LogOut, TableProperties } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: BarChart3 },
  { href: "/admin/units", label: "Manage Units", icon: TableProperties },
  { href: "/admin/meetings", label: "Meetings", icon: CalendarDays },
  { href: "/", label: "Website", icon: Home }
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  };

  return (
    <aside className="border-border bg-surface lg:min-h-screen lg:border-r">
      <div className="border-b border-border p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Aurum Admin</p>
        <h1 className="font-display text-2xl">Control Room</h1>
      </div>
      <nav className="grid gap-2 p-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 border px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300",
                pathname === item.href
                  ? "border-gold bg-gold text-heading"
                  : "border-transparent text-muted hover:border-gold/50 hover:text-gold"
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
        <button
          onClick={logout}
          className="mt-4 flex items-center gap-3 border border-border px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-muted transition-all duration-300 hover:border-gold hover:text-gold"
        >
          <LogOut size={18} />
          Logout
        </button>
      </nav>
    </aside>
  );
}
