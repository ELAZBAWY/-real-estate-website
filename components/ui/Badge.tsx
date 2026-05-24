import { cn, propertyTypeLabel, statusLabel } from "@/lib/utils";
import { PropertyStatus, PropertyType } from "@/types/property";

type BadgeProps = {
  children?: React.ReactNode;
  type?: PropertyType;
  status?: PropertyStatus;
  className?: string;
};

export function Badge({ children, type, status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
        status === "available" && "border-emerald-700/30 text-emerald-700",
        status === "reserved" && "border-amber-700/30 text-amber-700",
        status === "sold" && "border-red-700/30 text-red-700",
        type === "villa" && "border-gold/60 text-gold",
        type === "townhouse" && "border-gold-light/50 text-gold-light",
        type === "apartment" && "border-heading/20 text-heading",
        type === "office" && "border-sky-700/30 text-sky-700",
        type === "commercial" && "border-purple-700/30 text-purple-700",
        !status && !type && "border-gold/40 text-gold",
        className
      )}
    >
      {children ?? (status ? statusLabel(status) : type ? propertyTypeLabel(type) : null)}
    </span>
  );
}
