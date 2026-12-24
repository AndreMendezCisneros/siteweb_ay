import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getDict } from "@/lib/i18n";
import { isOfferLive } from "@/lib/season";
import { alternatesFor } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale).season;
  return {
    title: t.title,
    description: t.description,
    alternates: alternatesFor(locale, "/promocion"),
  };
}

export default async function PromocionPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = dict.season;
  const live = isOfferLive();
  const wa = `https://wa.me/${dict.site.whatsappDigits}?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <>
      <PageHero
        eyebrow={live ? `${locale === "en" ? "50%" : "50 %"} ${t.badge}` : undefined}
        title={live ? t.title : t.endedTitle}
        description={live ? t.description : t.endedText}
      />
      <Section>
        {live ? (
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold text-ink">
              {t.termsTitle}
            </h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {t.terms.map((term) => (
                <div key={term.label} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-ink">{term.label}</dt>
                  <dd className="leading-relaxed text-muted">{term.text}</dd>
                </div>
              ))}
            </dl>
            <Button href={wa} className="mt-8">
              {t.cta}
            </Button>
          </div>
        ) : (
          <Button href={`/${locale}/contacto`}>{dict.cta.primary}</Button>
        )}
      </Section>
    </>
  );
}
