import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function ModuleCard({
  href,
  name,
  summary,
  status,
  availableLabel,
  comingLabel,
  ctaLabel,
  newLabel,
}: {
  href: string;
  name: string;
  summary: string;
  status: "available" | "coming-soon";
  availableLabel: string;
  comingLabel: string;
  ctaLabel: string;
  newLabel?: string;
}) {
  return (
    <Link
      href={href}
      className="module-card group flex h-full flex-col rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-sm transition-[border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <StatusBadge status={status} availableLabel={availableLabel} comingLabel={comingLabel} newLabel={newLabel} />
      <h3 className="mt-3 font-[family-name:var(--font-syne)] text-xl font-semibold text-ink group-hover:text-primary">
        {name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{summary}</p>
      <span className="mt-5 text-sm font-semibold text-primary transition-transform duration-200 group-hover:translate-x-0.5">
        {ctaLabel} →
      </span>
    </Link>
  );
}
