import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ScreenshotFrame } from "@/components/visuals/ScreenshotFrame";
import type { Dict } from "@/lib/i18n";
import { getNewModules } from "@/lib/modules";

export function NewModules({ locale, dict }: { locale: string; dict: Dict }) {
  const t = dict.newModules;

  return (
    <Section band id="novedades">
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {getNewModules(dict).map((mod) => (
              <li key={mod.slug}>
                <Link
                  href={`/${locale}/modulos/${mod.slug}`}
                  className="group flex items-start justify-between gap-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>
                    <span className="block font-[family-name:var(--font-syne)] font-semibold text-ink group-hover:text-primary">
                      {mod.name}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{mod.summary}</span>
                  </span>
                  <span
                    className="mt-0.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Reveal>
          <ScreenshotFrame src="/images/sys_notas.webp" alt={t.imageCaption} caption={t.imageCaption} />
        </Reveal>
      </div>
    </Section>
  );
}
