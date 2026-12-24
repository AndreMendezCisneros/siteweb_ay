import { locales } from "@/lib/i18n";

/** Canonical y hreflang de una ruta concreta (sin esto, todas heredan los del inicio). */
export function alternatesFor(locale: string, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
  };
}
