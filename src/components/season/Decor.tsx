import type { ComponentProps } from "react";
import { Mascot } from "@/components/season/Mascot";
import { SeasonGate } from "@/components/season/SeasonGate";
import { isSeason } from "@/lib/season";

/** Guirnalda de luces. Decorativa: el padre debe ser `relative`. */
export function Garland({ className = "" }: { className?: string }) {
  if (!isSeason()) return null;
  return (
    <SeasonGate>
      <div className={`garland ${className}`} aria-hidden />
    </SeasonGate>
  );
}

/** Nieve suave. Decorativa: el padre debe ser `relative overflow-hidden`. */
export function Snow() {
  if (!isSeason()) return null;
  return (
    <SeasonGate>
      <div className="snow" aria-hidden />
    </SeasonGate>
  );
}

/** Pinos y nieve acumulada al pie de una portada. El padre debe ser `relative`. */
export function SnowBank() {
  if (!isSeason()) return null;
  return (
    <SeasonGate>
      <div className="snowbank" aria-hidden />
    </SeasonGate>
  );
}

/** Mascota navideña: al tocarla nieva hasta cubrir la página unos segundos. */
export function SeasonMascot(props: ComponentProps<typeof Mascot>) {
  if (!isSeason()) return null;
  return (
    <SeasonGate>
      <Mascot {...props} />
    </SeasonGate>
  );
}
