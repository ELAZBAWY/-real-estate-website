import { GoldDivider } from "@/components/ui/GoldDivider";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
};

export function SectionTitle({
  title,
  subtitle,
  align = "center"
}: SectionTitleProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="font-display text-4xl font-semibold text-heading md:text-5xl">
        {title}
      </h2>
      {align === "center" ? <GoldDivider /> : <div className="my-4 h-px w-16 bg-gold" />}
      {subtitle ? <p className="text-muted">{subtitle}</p> : null}
    </div>
  );
}
