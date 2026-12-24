import type { Dict } from "@/lib/i18n";

export type ModuleEntry = Dict["modules"][number];

const NEW_MODULES = new Set(["notas", "pagos", "personal", "citas", "cartillas"]);

/** Captura principal de cada módulo. Solo hay entrada cuando existe una pantalla sin datos personales. */
const MODULE_IMAGES: Record<string, string> = {
  asistencia: "/images/sys_asistencia.webp",
  incidencias: "/images/page_incidencia.png",
  dashboard: "/images/sys_reportes.webp",
  notas: "/images/sys_notas.webp",
  cartillas: "/images/sys_cartillas_resultados.webp",
};

export function isNewModule(slug: string) {
  return NEW_MODULES.has(slug);
}

export function getNewModules(dict: Dict) {
  return dict.modules.filter((m) => isNewModule(m.slug));
}

export function getModuleImage(slug: string) {
  return MODULE_IMAGES[slug];
}

export function getAvailableModules(dict: Dict) {
  return dict.modules.filter((m) => m.status === "available");
}

export function getComingModules(dict: Dict) {
  return dict.modules.filter((m) => m.status === "coming-soon");
}

export function getModule(dict: Dict, slug: string) {
  return dict.modules.find((m) => m.slug === slug);
}

export function getModuleSlugs(dict: Dict) {
  return dict.modules.map((m) => m.slug);
}
