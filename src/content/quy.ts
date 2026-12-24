import { campaign } from "./campaign";
import type { Dict } from "./es";

export const quy: Dict = {
  locale: "quy",
  season: campaign.quy,
  site: {
    name: "AsisAcademy",
    tagline: "Academiaykipaq kamachina plataformam",
    description:
      "Asistencia, incidencias, carnets, reportes, tayta-mama portal wan mensajería hukllapi — rolman hina yaykuywan, huklla cheqaq willakuywan.",
    definition:
      "AsisAcademyqa RYJEC-pa tecnología plataformanmi academiakunata kamachinanpaq, digitalizaciónpaq.",
    promise:
      "Academiapaq allin tecnología: huklla cheqaq willakuy, rolman hina yaykuywan.",
    url: "https://asisacademy.com",
    ogLocale: "quy_PE",
    parentBrand: "RYJEC",
    emails: {
      contact: "contacto@ryjec.com",
      form: "trabajoandre4@gmail.com",
    },
    phone: "+51 949 261 503",
    phones: ["+51 926 764 186", "+51 947 854 586", "+51 900 116 737"],
    whatsappDigits: "51949261503",
  },
  cta: {
    primary: "Qillqay gratis prueba",
    secondary: "Plataformata reqsiy",
    pilot: "Piloto prueba 30 p'unchaw",
    contact: "Rimaykuway",
    submit: "Mañakuyta apachiy",
    seeModules: "Módulokunata qaway",
    seePlans: "Planekunata qaway",
    howItWorks: "Imaynataq llamkan",
    bandTitle: "¿AsisAcademyta academiaykiman apamusunchik?",
    bandDescription:
      "Instalación, capacitacion wan carnets personalizadospi yanapasayki. 30 p'unchaw gratis pruebawan qallariy.",
  },
  announcement: {
    text: "AsisAcademyta academiaykiman churay · gratis prueba 30 p'unchaw",
    cta: "Qillqay gratis prueba",
  },
  nav: [
    { href: "/", label: "Qallariy" },
    { href: "/nosotros", label: "Ñuqanchik" },
    { href: "/plataforma", label: "Plataforma" },
    { href: "/como-funciona", label: "Imaynataq llamkan" },
    { href: "/instituciones", label: "Academiakuna" },
    { href: "/planes", label: "Planekuna" },
    { href: "/modulos", label: "Módulokuna" },
    { href: "/contacto", label: "Rimanakuy" },
  ],
  ui: {
    skipToContent: "Contenidoman rinay",
    openMenu: "Menúta kichay",
    closeMenu: "Menúta wichqay",
    available: "Kachkanña",
    comingSoon: "Hamunraq",
    newLabel: "Musuq",
    playVideo: "Videota qaway",
    knowMore: "Astawan qaway",
    seeModule: "Módulota qaway",
    enter: "Yaykuy",
    prev: "Ñawpaq",
    next: "Qatiq",
    byRyjec: "RYJEC-pa marcanmi",
    mockCaption: "Panelpa rikuynin, demostración datoswan",
    notFound: {
      code: "404",
      title: "Página mana tarisqa",
      text: "Kay ñanqa manam kanchu utaq hukman apasqa. Qallariman kutiy utaq gratis pruebaykita mañakuy.",
      home: "Qallariman riy",
    },
  },
  modules: [
    {
      slug: "asistencia",
      name: "Asistencia",
      status: "available",
      summary: "QR utaq código de barras escaneo. Chayamuykuna lluqsiykuna tiempo realpi.",
      description:
        "Punkupi yaykuy lluqsiy qillqay. Chay willakuyqa chaylla p'unchawmi dirección, auxiliares wan familias autorizadaspaq kachkan.",
      benefits: [
        "Punkupi segundospi escaneo",
        "Tardanzas faltas chaylla p'unchaw rikukunku",
        "Estudiante secciónman hina historial",
      ],
    },
    {
      slug: "incidencias",
      name: "Incidencias",
      status: "available",
      summary: "Rolman hina qillqay, academia tipokuna wan reincidencia qatikuy.",
      description:
        "Incidenciakunata qillqay qatikuy, academia tipokunawan. Direcciónpaq reincidencia patrónkunata rikuchin.",
      benefits: [
        "Incidencia tipokuna configurables",
        "Rolman hina qatikuy",
        "Reincidencia alertakuna direcciónpaq",
      ],
    },
    {
      slug: "dashboard",
      name: "Dashboard",
      status: "available",
      summary: "Indicadores reportes direcciónpaq, mana planilla makillawan.",
      description:
        "Asistencia incidencias indicadoreswan panel: dirección datoswan decidinanpaq, mana ch'eqerisqa planillakunawan.",
      benefits: [
        "P'unchawpa periodo indicadores",
        "Direcciónpaq listo reportes",
        "Huklla cheqaq willakuy operativa",
      ],
    },
    {
      slug: "carnets",
      name: "Carnets",
      status: "available",
      summary: "Academia marcayuq credenciales, escaneanapaq listo.",
      description:
        "Institucional credenciales academia marcawan, punkupi escaneo flujoqpaq listo.",
      benefits: [
        "Sapa carnetpi institucional marca",
        "QR utaq código de barraspaq listo",
        "Impresión implementaciónpi yanapay",
      ],
    },
    {
      slug: "portal-padres",
      name: "Tayta-mama portal",
      status: "available",
      summary: "Asistencia incidencias autorizasqa consulta.",
      description:
        "Familias autorizadas asistencia incidenciakunata sapallan portalpi qawanku, mana improvisado chatkunaman hap'isqa.",
      benefits: [
        "Familiawan autorizasqa yaykuy",
        "Asistencia incidencias consulta",
        "Institucional canal, mana WhatsApp grupo",
      ],
    },
    {
      slug: "mensajeria",
      name: "Mensajería",
      status: "available",
      summary: "Academia ↔ familiakuna sapallan aplicativowan.",
      description:
        "AsisAcademy aplicativo mensajería: academia familiakunawan rimanakuynin historialwan, claro roleswan.",
      benefits: [
        "Comunicaciónpaq sapallan aplicativo",
        "Institucional historial",
        "Roles permisos definidos",
      ],
    },
    {
      slug: "notas",
      name: "Notas ranking",
      status: "available",
      summary: "Makiwan utaq Excelwan notas, semanal ranking, ciclopa promedion.",
      description:
        "Notaskunata makiwan utaq Excelmanta churay, áreaman hina rankingta qaway, dirección aprobaptin semanata publicay.",
      benefits: [
        "Makiwan utaq Excelwan churay",
        "Semanal ranking, promedio acumulado",
        "Familiakunapaq appnipi publicasqa",
      ],
    },
    {
      slug: "pagos",
      name: "Pensiones pagokuna",
      status: "available",
      summary: "Pensiones, talleres, cobro conceptokuna kamachiy.",
      description:
        "Pensionesta, tallereskunata, hukkuna cobro conceptokunata qillqay; pi pagasqanña, pi manaraq, chayta qaway.",
      benefits: [
        "Sapa yachakuqpa pagon",
        "Pensiones, talleres, hukkuna conceptos",
        "Familiakunaman willakuy",
      ],
    },
    {
      slug: "personal",
      name: "Personalpa asistencian",
      status: "available",
      summary: "Llamkaqkunapa yaykuynin, lluqsiynin, horas extran, justificacionnin.",
      description:
        "Yachachiqkunapa, personalpa asistencianta apay: yaykuy, lluqsiy, chinkasqa tiempo, horas extra, justificaciones, reportes.",
      benefits: [
        "Equipopa yaykuynin lluqsiynin",
        "Horas extra, chinkasqa tiempo",
        "PDF, Excel reportes",
      ],
    },
    {
      slug: "citas",
      name: "Tayta-mamawan citas",
      status: "available",
      summary: "Apoderadokunawan huñunakuyta programay, qatikuyta waqaychay.",
      description:
        "Sistemamanta apoderadokunawan citasta programay, sapa huñunakuypa registronta waqaychay.",
      benefits: [
        "Yachakuqwan tinkisqa citas",
        "Huñunakuykunapa historialnin",
        "Compromisokunata qatikuy",
      ],
    },
    {
      slug: "cartillas",
      name: "Cartilla leeq",
      status: "available",
      summary: "Escaneasqa cartillakunata wichachiy, pichqa pasopi notasta chaskiy.",
      description:
        "Claveta churay, PDFta utaq fotokunata wichachiy, iskayrayachiqkunata qaway, loteta aprobay, resultadosta Notasman apachiy.",
      benefits: [
        "PDF, JPG, PNG chaskin",
        "Cursoman áreaman hina puntaje",
        "Sapa tapukuypa análisisnin, Excel",
      ],
    },
    {
      slug: "matricula",
      name: "Matrícula",
      status: "coming-soon",
      summary: "Admisión matrícula proceso.",
      description: "Admisión matrícula proceso. Roadmappi; manam kunan llamkanchu.",
      benefits: ["Admisión", "Documentación", "Ñawpaq asignación"],
    },
    {
      slug: "alumnos",
      name: "Yachakuqkuna",
      status: "coming-soon",
      summary: "Estudiante ficha kamachiy.",
      description: "Estudiante fichakuna kamachiy. Roadmappi.",
      benefits: ["Estudiante ficha", "Historial", "Institucional datos"],
    },
    {
      slug: "docentes",
      name: "Yachachiqkuna",
      status: "coming-soon",
      summary: "Docente personal kamachiy.",
      description: "Docente personal kamachiy. Roadmappi.",
      benefits: ["Docente personal", "Asignaciones", "Roles"],
    },
    {
      slug: "aulas-horarios",
      name: "Aulas horarios",
      status: "coming-soon",
      summary: "Aulas asignación programación.",
      description: "Aulas horarios asignación. Roadmappi.",
      benefits: ["Aulas", "Horarios", "Programación"],
    },
  ],
  messengerApp: {
    title: "Familikunapaq app (Android)",
    description:
      "Tayta-mamakuna AsisAcademy Messenger descargayta atinku celularninkupi instalaspa academia mensajekunata chaskinapaq apachinapaq.",
    button: "APK descargay",
    note: "Android archivo (.apk). Celular mana reqsisqa origen apps instalay permiso mañaptinqa kay instalaciónllapaq activay.",
    href: "/app/asisacademy_Messenger.apk",
    galleryTitle: "Appqa kayhina rikurin",
    galleryDescription:
      "Mensajes, asistencia, incidencias wan apoderado perfil — celularpi, academia kaqlla willakuyninwan.",
    screens: [
      { src: "/images/app_mensajes.jpg", label: "Mensajes" },
      { src: "/images/app_asistencia.jpg", label: "Asistencias" },
      { src: "/images/app_incidencia.jpg", label: "Incidencias" },
      { src: "/images/app_perfil.jpg", label: "Perfil" },
    ],
    promo: {
      title: "Promo video",
      youtubeId: "1TIvseXgww4",
    },
    videos: [
      {
        title: "Imaynataq appta llamkachiy",
        youtubeId: "EhiZSqiEcg0",
      },
      {
        title: "Imaynataq appta instalay",
        youtubeId: "I9uBEF_a8xo",
      },
    ],
  },
  institutions: [
    {
      slug: "institucion-a",
      name: "Institución A",
      location: "Ayacucho",
      status: "Producciónpi",
      description: "AsisAcademywanña asistencia incidenciakunata kamachiq academia.",
      href: "#",
    },
    {
      slug: "institucion-b",
      name: "Institución B",
      location: "Ayacucho",
      status: "Producciónpi",
      description: "AsisAcademywanña producciónpi llamkaq academia.",
      href: "#",
    },
  ],
  plans: [
    {
      slug: "esencial",
      name: "Esencial",
      summary: "Asistencia básica comunicación.",
      features: ["Asistencia carnets", "Tayta-mama portal", "Mensajería"],
    },
    {
      slug: "academico",
      name: "Académico",
      summary: "Esencial + operativo qatikuy.",
      features: ["Tukuy Esencial", "Incidencias reincidencia", "Dashboard reportes"],
    },
    {
      slug: "gestion",
      name: "Gestión",
      summary: "Sapa p'unchaw llamkay, administraciónpas.",
      features: ["Tukuy Académico", "Pensiones pagokuna", "Notas ranking", "Personal, tayta-mamawan citas", "Cartilla leeq"],
    },
    {
      slug: "integral",
      name: "Integral",
      summary: "Educativa gestión suite.",
      features: ["Tukuy Gestión", "Matrícula horarios (hamuq)", "RYJEC yanapay"],
    },
  ],
  methodology: [
    {
      step: "01",
      title: "Jap'iy",
      description: "Academiata reqsinchik: punku, horarios, roles wan kunan imataq nanan.",
    },
    {
      step: "02",
      title: "Analizay",
      description: "Asistencia, incidencias wan familiakunawan imaynataq rimanankuta mapanchik.",
    },
    {
      step: "03",
      title: "Niy",
      description:
        "30 p'unchaw gratis pruebata huk huch'uy grupoqwan armanchik, academiata mana sayachiychu.",
    },
    {
      step: "04",
      title: "Ruway",
      description:
        "AsisAcademyta configuranchik, rolman hina usuarios wan institucional marcayuq carnets.",
    },
    {
      step: "05",
      title: "Yanapay",
      description: "Piloto pacham capacitacion soporte: punku, aula wan dirección.",
    },
    {
      step: "06",
      title: "Wiñachiy",
      description:
        "Academia wiñaptin plataformaqa wiñanmi: pensiones, notas utaq personalpa asistencianta necesitaspayki yapanki.",
    },
  ],
  audiences: [
    {
      slug: "direccion",
      name: "Dirección / Admin",
      summary: "Academiata configura, indicadores, reportes wan reincidencia alertakunata qawan.",
    },
    {
      slug: "docentes",
      name: "Yachachiqkuna auxiliares",
      summary: "Punku aula: escaneo, sección asistencia wan p'unchaw incidencias.",
    },
    {
      slug: "familias",
      name: "Familikuna",
      summary: "Autorizasqa portal wan sapallan aplicativo mensajería, mana improvisado chatkuna.",
    },
  ],
  faq: [
    {
      q: "¿Ima laya academiapaqmi?",
      a: "AsisAcademyqa punku control, incidencias wan familiakunawan comunicación necesitachkaq academiakunapaqmi. Kunanqa Ayacucho-Huamanga academiakunapi llamkan.",
    },
    {
      q: "¿Imaynataq gratis pruebataq llamkan?",
      a: "30 p'unchaw huk huch'uy grupoqwan (aula utaq ciclo), instalación, capacitacion wan soporte. Comercial WhatsApp: 949 261 503.",
    },
    {
      q: "¿Academia imataq necesitán qallarinanpaq?",
      a: "Punku personal, dirección responsable wan estudiante horarios datos. Ñuqanchik sistemata carnetkunata configuranchik.",
    },
    {
      q: "¿Familikuna imaynataq willakuyta chaskinku?",
      a: "Tayta-mama portalwan wan AsisAcademy aplicativo mensajeríawan. WhatsApp 949 261 503qa comercial / demo canalllam.",
    },
    {
      q: "¿Pagos notaswanmi?",
      a: "Arí. Pensiones pagokuna, notas ranking, personalpa asistencian, tayta-mamawan citas kachkanña. Qallariymanta utaq qhepaman yapayta atinki.",
    },
    {
      q: "¿Ima módulokuna qatimuq?",
      a: "Matrícula, yachakuqkuna, yachachiqkuna, aulas horarios. Hamunraq nisqa kachkanku.",
    },
  ],
  productVisuals: {
    galleryEyebrow: "Producto",
    galleryTitle: "AsisAcademyqa ukhunpi kayhina rikurin",
    galleryDescription:
      "Sistemapa pantallankuna demostración utaq anonimizasqa datoswan: asistencia, notas, reportes, incidencias, hukkunapas.",
    galleryCaption: "Instituciónman hina personalizable interfaz",
    heroAlt: "AsisAcademy inicio panel",
    screens: [
      { key: "inicio", label: "Inicio / dashboard" },
      { key: "asistencia", label: "Llegadas control" },
      { key: "notas", label: "Notas ranking" },
      { key: "cartillas-clave", label: "Kutichiykunapa claven" },
      { key: "cartillas-resultados", label: "Cartillakunapa resultadon" },
      { key: "tutor", label: "Punkupi escaneo" },
      { key: "incidencia", label: "Incidencias lista" },
      { key: "estudiantes", label: "Yachakuqkuna padrón" },
      { key: "catalogo", label: "Faltas catálogo" },
      { key: "reportes", label: "Reportes" },
      { key: "administrador", label: "Configuración" },
    ],
    carnetTitle: "Academia marcayuq carnets",
    carnetDescription:
      "Escaneanapaq listo credenciales diseñanchik: tipografía, colores wan detalles institucional identidadman. Sapa academiaqa huklla rikurin, punku flujo mana p'akispapas.",
    carnetAlt: "AsisAcademy carnet ejemplo",
    carnetPoints: [
      "Institucional logo colores carnetpi",
      "Código de barras utaq QR escánerpaq listo",
      "Estudiante datos claro puerta familiapaq",
      "Diseño impresiónpi yanapay",
    ],
  },
  personalization: {
    eyebrow: "Personalización",
    title: "Academiayki, sapallan visual identidadwan",
    description:
      "AsisAcademyqa manam huklla uyata forzanchu. Colores, logo, carnets wan pantallakunata instituciónman adaptanchik: plataformaqa ñawpaq p'unchawmantaraq qampa hina.",
    features: [
      "Institucional paleta botones, menú wan UI acentospi.",
      "Academia logo carnets, encabezados wan familiar portalpi.",
      "Llegada/salida horarios nivelman hina configurables.",
      "Faltas catálogo severidad direcciónwan definido.",
    ],
    examplesTitle: "Institucional look ejemplos",
    examples: [
      {
        name: "Academia Verde Andes",
        vibe: "Institucional verdes menú botonespi; sapallan escudoyuq carnet.",
        accent: "#15803d",
      },
      {
        name: "Academia Horizonte",
        vibe: "Navy sidebar wan celeste progreso; kaqlla identidadyuq portal.",
        accent: "#1d4ed8",
      },
      {
        name: "Academia Aurora",
        vibe: "AsisAcademy morado + tecnológico celeste; gradiente carnets.",
        accent: "#5b21e6",
      },
    ],
    note: "Kay sutikunaqa visual personalización ejemplosllam. Manam sitioq producción institucionesmanta aswan clientekunachu.",
  },
  newModules: {
    eyebrow: "Musuq kaqkuna",
    title: "Musuq módulokuna",
    description: "Planniykiman yapayta atinkiña. Kuska qallarichiy utaq aswan necesitasqaykiwan qallariy.",
    imageCaption: "Semanal notas, demostración datoswan",
  },
  home: {
    heroEyebrow: "AsisAcademy · RYJEC",
    heroVideoTitle: "AsisAcademy video",
    problemEyebrow: "Sasachakuywan propuesta",
    problemTitle: "Ch'eqerisqa planillakunamanta huklla cheqaq willakuyman",
    problemDescription:
      "Asistencia papelpi kachkaptin comunicación improvisado chatkunapi kachkaptin, direcciónqa tarde decidin. AsisAcademyqa tukuyta rolman hina yaykuywan hukllapi churan.",
    withoutTitle: "Kunan, mana sistemayuq",
    withoutItems: [
      "Punkuta makillawan qillqanku: tardanzas faltas tarde direcciónman chayan.",
      "WhatsApp grupokuna manam institucional canalchu: historial rol chinkan.",
      "Asistencia, incidencias avisos huk huk sitiyupi kachkanku; pipas mana kaqlla datota qawanchu.",
    ],
    withTitle: "AsisAcademywan",
    withItems: [
      "Punkupi escaneo wan direcciónpaq indicadores chaylla p'unchaw.",
      "Autorizasqa portal wan sapallan aplicativo mensajería familiakunapaq.",
      "Huklla cheqaq willakuy, kunanqa pensiones, notas, personalpas kaypi.",
    ],
    modulesEyebrow: "Módulokuna",
    modulesTitle: "Kunanña llamkachiyta atinki",
    modulesDescription:
      "Punkumanta notaskama, pensioneskama. Ruwakuchkaqraqqa sapaqpi rikurin, hamunraq nisqa.",
    methodEyebrow: "Imaynataq llamkan",
    methodTitle: "Sapa etapatapi ima kan",
    methodDescription:
      "Soqta etapa. Unay tiempo relación: gratis pruebamanta academiawan wiñaq plataformakama.",
    audiencesEyebrow: "Uyariqkuna",
    audiencesTitle: "Pipaqmi AsisAcademy",
    audiencesDescription:
      "Sapa perfilqa paypaq kaqllata qawan. Willakuyqa kaqllam; yaykuyqa manam.",
    roadmapEyebrow: "Roadmap",
    roadmapTitle: "Qamwan wiñaq plataforma",
    roadmapDescription:
      "Kay módulokuna manaraq kachkankuchu. Manam kunan funcional hina venderankuchu.",
    institutionsEyebrow: "AsisAcademytaña llamkachinku",
    institutionsTitle: "Producciónpi academiakuna",
    institutionsDescription:
      "Asistencia incidenciakunata plataformawanña kamachiq academiakuna.",
    plansEyebrow: "Planekuna",
    plansTitle: "Alcanceta akllay, mana inventasqa preciota",
    plansDescription:
      "Tawa nivel configurables. Mana publicasqa tarifas: gratis pruebata tapukuy, propuestata armanaykipaq.",
    faqEyebrow: "FAQ",
    faqTitle: "Sapa kuti tapukuykuna",
    valueTitle: "Academiapaq allin tecnología, RYJEC-pa ruwasqan",
    valuePoints: [
      {
        title: "Huklla cheqaq willakuy",
        text: "Asistencia, incidencias avisos kaqlla sistemapi dirección familiakunapaq.",
      },
      {
        title: "Rolman hina yaykuy",
        text: "Sapa perfilqa paypaq kaqllata qawan. Willakuyqa kaqllam; permisoqa manam.",
      },
      {
        title: "Academiawan wiñan",
        text: "Asistenciawan qallariy, hinaspa pensiones, notas, personal utaq citasta necesitaspayki yapay.",
      },
    ],
  },
  pages: {
    plataforma: {
      metaTitle: "Plataforma",
      metaDescription:
        "AsisAcademy: academiapa operativo base — asistencia, incidencias, carnets, portal wan mensajería.",
      heroEyebrow: "Plataforma",
      heroTitle: "Manam asistencia controlllamchu",
      heroDescription:
        "Academiapa operativo basenmi: escaneo, incidencias historial, indicadores, credenciales, familiar portal wan sapallan aplicativo mensajería.",
    },
    modulos: {
      metaTitle: "Módulokuna",
      metaDescription: "AsisAcademy módulos catálogo: kachkanña wan hamunraq.",
      heroEyebrow: "Módulokuna",
      heroTitle: "Módulos catálogo",
      heroDescription:
        "Kunan disponibles wan honesto roadmap. Mana listochu kachkaptinqa manam listo hina rikuchinchikchu.",
      availableTitle: "Kachkanña",
      comingTitle: "Hamunraq",
    },
    comoFunciona: {
      metaTitle: "Imaynataq llamkan",
      metaDescription: "AsisAcademy implementación: gratis pruebamanta academia wiñaykama.",
      heroEyebrow: "Imaynataq llamkan",
      heroTitle: "Pilotomanta wiñaq plataformakama",
      heroDescription:
        "AsisAcademyta academia llamkayta mana sayachiychu churanapaq claro procesowan llamkanchik.",
    },
    instituciones: {
      metaTitle: "Academiakuna",
      metaDescription: "AsisAcademyta producciónpiña llamkachiq academiakuna.",
      heroEyebrow: "Academiakuna",
      heroTitle: "AsisAcademypi confiaq academiakuna",
      heroDescription:
        "Ayacucho-Huamanga academiakuna asistencia incidenciakunata plataformawanña kamachinku.",
    },
    planes: {
      metaTitle: "Planekuna",
      metaDescription: "AsisAcademy planekuna configurables. Mana inventasqa precios.",
      heroEyebrow: "Planekuna",
      heroTitle: "Alcanceta akllay",
      heroDescription:
        "Tawa nivel. Gratis pruebata tapukuy, academiaykiman hina propuestata armanchik.",
      note: "Manam tarifakunata publicanchikchu. Sapa propuestaqa cheqaq contextoykiwanmi definikun.",
    },
    nosotros: {
      metaTitle: "Ñuqanchik",
      metaDescription: "AsisAcademyqa Ayacuchopi paqarisqa RYJEC marca.",
      heroEyebrow: "Ñuqanchik",
      heroTitle: "Academiapaq allin tecnología, RYJEC-pa ruwasqan",
      heroDescription:
        "AsisAcademyqa Ayacuchopi paqarin planillakunata improvisado chatkunata reemplazanapaq: huklla cheqaq willakuy, rolman hina yaykuywan.",
      teamTitle: "RYJEC equipo",
      teamDescription: "AsisAcademyta ruwaq RYJEC equipo.",
      teamCaption: "RYJEC equipo",
    },
    contacto: {
      metaTitle: "Rimanakuy",
      metaDescription: "AsisAcademy gratis pruebaykita mañakuy. WhatsApp 949 261 503.",
      heroEyebrow: "Rimanakuy",
      heroTitle: "Gratis pruebaykita mañakuy",
      heroDescription:
        "Academiaykimanta willawayku. WhatsApp utaq correowan 30 p'unchaw pilotomanta claro kutichisayki.",
      formTitle: "Mañakuy formulario",
      formDescription: "Datokunata hunt'achiy utaq WhatsAppwan qillqawayku.",
      whatsappLabel: "Comercial WhatsApp",
      phonesTitle: "Teléfonos",
      afterTitle: "Qatiqpi ima kan",
      afterSteps: [
        { title: "Jap'inchik.", text: "Academiaykipa contextota ñawinchayku." },
        { title: "Kutichinchik.", text: "Pilotoq qatiq pasokunawan qillqasayki." },
        { title: "Niychik.", text: "Encaje kaptinqa 30 p'unchaw gratis pruebata armanchik." },
      ],
    },
    legalPrivacidad: {
      metaTitle: "Privacidad política",
      heroTitle: "Privacidad política",
      heroDescription: "Willakuwasqaykita imaynataq tratanchik.",
      intro:
        "AsisAcademy (RYJEC marca) privacidadniykita respetan. Kay políticaqa formulario utaq correowan apachisqa datos personales tratamientota willan.",
      sections: [
        {
          heading: "Responsable",
          body: "RYJEC — Ayacucho, Perú. Contacto: contacto@ryjec.com.",
        },
        {
          heading: "Datos",
          body: "Suti, correo, teléfono, academia wan consultaykipa contenido.",
        },
        {
          heading: "Finalidad",
          body: "Gratis prueba, demo utaq información mañakuykunata atendenapaq. Manam datos personales venderanchikchu.",
        },
        {
          heading: "Derechos",
          body: "Acceso, actualización utaq eliminaciónta mañawayta atinki contacto@ryjec.com-man qillqaspa.",
        },
      ],
      updated: "Qhipa actualización: agosto 2026.",
    },
    legalTerminos: {
      metaTitle: "Términos condiciones",
      heroTitle: "Términos condiciones",
      heroDescription: "asisacademy.com sitio uso condiciones.",
      intro:
        "Kay sitiota llamkachispa kay condiciones aceptanki. Informativo contenidoqa manam servicio contratuchu kan, propuesta utaq piloto formalizasqakama.",
      sections: [
        {
          heading: "Sitio uso",
          body: "Sitio willakuyqa orientativa. Hamunraq nisqa módulokuna manam kunan oferta partechu.",
        },
        {
          heading: "Comercial contacto",
          body: "WhatsApp 949 261 503qa comercial canalmi. Familikunawan operativo canalqa AsisAcademy portal mensajeríam.",
        },
      ],
      updated: "Qhipa actualización: agosto 2026.",
    },
    legalCookies: {
      metaTitle: "Cookies política",
      heroTitle: "Cookies política",
      heroDescription: "asisacademy.com-pi cookies uso.",
      intro:
        "Kay sitioqa funcionamientoqpaq necesario técnicas cookiekunata llamkachinman. Kay versiónpi manam terceros publicidad cookiekunata llamkanchikchu.",
      sections: [
        {
          heading: "Control",
          body: "Navegadorykita configurayta atinki cookiekunata bloquenapaq. Wakin funcionesqa afectasqa kanman.",
        },
      ],
      updated: "Qhipa actualización: agosto 2026.",
    },
    legalReclamaciones: {
      metaTitle: "Reclamaciones libro",
      heroTitle: "Reclamaciones libro",
      heroDescription: "AsisAcademywan relacionasqa reclamos canal.",
      intro:
        "AsisAcademy serviciowan relacionasqa reclamota apachinaykipaq, contacto@ryjec.com-man qillqawayku: datoykikuna, reclamado hecho wan mañakuyniyki.",
      sections: [
        {
          heading: "Kutichiy",
          body: "Aplicable normativawan reclamo tipoman hina razonable plazoqpi kutichisayki.",
        },
      ],
      updated: "Qhipa actualización: agosto 2026.",
    },
  },
  form: {
    name: "Suti",
    email: "Correo",
    school: "Academia",
    phone: "Teléfono (munanki chayqa)",
    need: "Academiaykimanta willawayku",
    needPlaceholder: "Approximate size, punku, imataq allichayta munanki…",
    sending: "Apachichkan…",
    errors: {
      name: "Sutiykita qillqay.",
      email: "Correoykita qillqay.",
      emailInvalid: "Allin correota qillqay.",
      school: "Academia sutinta qillqay.",
      need: "Astawan willawayku.",
      generic: "Sasachakuy karqa. WhatsApp 949 261 503-man qillqawayku.",
    },
    success: {
      title: "Huk pasolla faltan: mensajeykita apachimuwayku",
      body: "Mensajeykiqa listoña, qillqasqayki datoswan. Imaynata apachiyta akllay, chaynallataq kutichisaykiku.",
      openWhatsapp: "WhatsAppwan apachiy",
      openEmail: "Correowan apachiy",
      another: "Formularioman kutiy",
    },
  },
  footer: {
    tagline: "Academiakunapaq gestión plataforma. RYJEC-pa marcanmi.",
    product: "Producto",
    company: "Empresa",
    legal: "Legal",
    privacy: "Privacidad",
    terms: "Términos",
    cookies: "Cookies",
    claims: "Reclamaciones",
    rights: "Tukuy derechos reservados.",
  },
  whatsappFloat: {
    label: "WhatsAppwan gratis pruebata mañakuy",
    message:
      "Napaykullayki AsisAcademy, academiaypaq 30 p'unchaw gratis pruebata mañakuyta munani.",
  },
};
