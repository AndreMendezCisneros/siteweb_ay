import Link from "next/link";
import { SeasonGate } from "@/components/season/SeasonGate";

export function OfferBar({ text, cta, href }: { text: string; cta: string; href: string }) {
  return (
    <SeasonGate>
      <div className="offer-bar text-white">
        <div className="mx-auto flex max-w-[var(--container)] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2.5 text-center text-sm">
          <p className="font-medium">{text}</p>
          <Link
            href={href}
            className="font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {cta} →
          </Link>
        </div>
      </div>
    </SeasonGate>
  );
}
