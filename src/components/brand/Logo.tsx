import Image from "next/image";
import Link from "next/link";
import { SeasonGate } from "@/components/season/SeasonGate";

export function Logo({
  className = "",
  light = false,
  href = "/",
  festive = false,
}: {
  className?: string;
  light?: boolean;
  href?: string;
  /** Gorro navideño sobre el logo. Lo decide el servidor según la temporada. */
  festive?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center gap-2.5 max-[400px]:gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      aria-label="AsisAcademy — Inicio"
    >
      <span className="relative shrink-0">
        <Image
          src="/images/logo_asisacademy_sf.png"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 object-contain max-[400px]:h-9 max-[400px]:w-9"
          preload
        />
        {festive ? (
          <SeasonGate>
            <svg viewBox="0 0 54 40" className="santa-hat" aria-hidden>
              <path d="M7 29C9 11 22 2 36 5c8 2 12 9 12 16-5-4-9-4-13-2l3 10Z" fill="#d42f45" />
              <circle cx="48" cy="24" r="5" fill="#fff" stroke="#e2e8f0" />
              <rect x="3" y="26" width="39" height="10" rx="5" fill="#fff" stroke="#e2e8f0" />
            </svg>
          </SeasonGate>
        ) : null}
      </span>
      <span
        className={`font-[family-name:var(--font-syne)] text-lg font-bold sm:text-xl tracking-[0.02em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        AsisAcademy
      </span>
    </Link>
  );
}
