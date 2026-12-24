export const productScreens = [
  {
    src: "/images/page_inicio.png",
    key: "inicio",
  },
  {
    src: "/images/sys_asistencia.webp",
    key: "asistencia",
  },
  {
    src: "/images/sys_notas.webp",
    key: "notas",
  },
  {
    src: "/images/sys_cartillas_clave.webp",
    key: "cartillas-clave",
  },
  {
    src: "/images/sys_cartillas_resultados.webp",
    key: "cartillas-resultados",
  },
  {
    src: "/images/sys_reportes.webp",
    key: "reportes",
  },
  {
    src: "/images/page_incidencia.png",
    key: "incidencia",
  },
  {
    src: "/images/page_estudiantes.png",
    key: "estudiantes",
  },
  {
    src: "/images/page_tutor.png",
    key: "tutor",
  },
] as const;

export type ProductScreenKey = (typeof productScreens)[number]["key"];
