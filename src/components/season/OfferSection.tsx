import Link from "next/link";
import { Garland } from "@/components/season/Decor";
import { SeasonGate } from "@/components/season/SeasonGate";
import { Container } from "@/components/ui/Container";
import type { Dict } from "@/lib/i18n";
import { isOfferLive } from "@/lib/season";

export function OfferSection({ locale, dict }: { locale: string; dict: Dict }) {
  if (!isOfferLive()) return null;
  const t = dict.season;
  const wa = `https://wa.me/${dict.site.whatsappDigits}?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <SeasonGate>
      <section className="py-10 sm:py-12 lg:py-14" aria-labelledby="oferta-navidad">
        <Container>
          <div className="offer-card relative overflow-hidden rounded-[var(--radius-lg)] px-6 pb-10 pt-14 text-white sm:px-10 lg:px-14">
            <Garland />
            <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
              <p className="font-[family-name:var(--font-syne)] font-bold leading-none tracking-tight">
                <span className="block text-7xl tabular-nums sm:text-8xl lg:text-9xl">50%</span>
                <span className="mt-2 block text-lg font-semibold text-white/85">{t.badge}</span>
              </p>
              <div>
                <h2
                  id="oferta-navidad"
                  className="text-balance font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight sm:text-4xl"
                >
                  {t.title}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{t.description}</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center justify-center rounded-[var(--radius-md)] bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-primary-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t.cta}
                  </a>
                  <Link
                    href={`/${locale}/promocion`}
                    className="px-2 py-2 text-sm font-semibold text-white underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t.termsLink}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </SeasonGate>
  );
}
