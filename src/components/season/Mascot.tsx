"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Llama } from "@/components/season/Llama";

type Phase = "idle" | "falling" | "clearing";

/** Tiempo que la página queda nevada y tiempo que tarda en despejarse (igual que en globals.css). */
const COVERED_MS = 4800;
const CLEAR_MS = 700;

/** Valores fijos por índice: mismos copos en cada visita, sin azar al renderizar. */
const FLAKES = Array.from({ length: 44 }, (_, i) => ({
  "--x": `${(i * 37 + (i % 5) * 7) % 100}%`,
  "--size": `${6 + ((i * 5) % 11)}px`,
  "--time": `${1500 + ((i * 230) % 1500)}ms`,
  "--wait": `${(i * 90) % 1300}ms`,
  "--drift": `${((i * 29) % 90) - 45}px`,
})) as CSSProperties[];

export function Mascot({
  label,
  hint,
  greeting,
  wish,
}: {
  label: string;
  hint: string;
  greeting: string;
  wish: string;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (phase === "idle") return;
    const timer = window.setTimeout(
      () => setPhase(phase === "falling" ? "clearing" : "idle"),
      phase === "falling" ? COVERED_MS : CLEAR_MS,
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhase("clearing");
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [phase]);

  return (
    <>
      <div className="mascot">
        <button
          type="button"
          aria-label={label}
          className="mascot-button"
          onClick={() => {
            setTouched(true);
            setPhase("falling");
          }}
        >
          <Llama className="h-full w-full" />
        </button>
        {touched ? null : (
          <span className="mascot-hint" aria-hidden>
            {hint}
          </span>
        )}
      </div>

      {phase === "idle" ? null : (
        <div className="snowstorm" data-phase={phase} onClick={() => setPhase("clearing")}>
          <div className="snowstorm-flakes" aria-hidden>
            {FLAKES.map((style, index) => (
              <span key={index} style={style} />
            ))}
          </div>
          <div className="snowstorm-pile">
            <div className="snowstorm-message" role="status">
              <Llama className="h-36 w-auto sm:h-44" />
              <p className="font-[family-name:var(--font-syne)] text-4xl font-bold text-[#b3202f] sm:text-6xl">
                {greeting}
              </p>
              <p className="max-w-md text-balance text-lg text-[#334155]">{wish}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
