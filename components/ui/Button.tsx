import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export function buttonVariants({
  variant = "primary",
  size = "md",
  className
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-sm border font-body font-semibold uppercase tracking-[0.16em] transition-all duration-300 ease-in-out disabled:pointer-events-none disabled:opacity-50",
    {
      "border-gold bg-gold text-heading hover:border-gold-light hover:bg-gold-light":
        variant === "primary",
      "border-gold bg-transparent text-gold hover:bg-gold hover:text-heading":
        variant === "outline",
      "border-transparent bg-transparent text-heading hover:border-gold/40 hover:text-gold":
        variant === "ghost",
      "px-3 py-2 text-[11px]": size === "sm",
      "px-5 py-3 text-xs": size === "md",
      "px-7 py-4 text-sm": size === "lg"
    },
    className
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
