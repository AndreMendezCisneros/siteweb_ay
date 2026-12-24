export function StatusBadge({
  status,
  availableLabel,
  comingLabel,
  newLabel,
}: {
  status: "available" | "coming-soon";
  availableLabel: string;
  comingLabel: string;
  /** Si llega, se muestra en lugar de «Disponible». */
  newLabel?: string;
}) {
  const isAvailable = status === "available";

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isAvailable
          ? newLabel
            ? "bg-primary text-white"
            : "bg-primary-soft text-primary"
          : "bg-border/60 text-muted"
      }`}
    >
      {isAvailable ? (newLabel ?? availableLabel) : comingLabel}
    </span>
  );
}
