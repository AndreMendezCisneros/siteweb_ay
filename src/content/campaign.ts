/** Textos de la campaña navideña. Fechas y cupos: ver también src/lib/season.ts */
const es = {
  bar: "Navidad: 50 % de descuento en tu implementación · primeros 5 clientes, hasta el 6 de enero",
  barCta: "Ver oferta",
  badge: "de descuento por Navidad",
  title: "Estrena sistema este año nuevo y paga la mitad de la implementación",
  description:
    "Los primeros 5 clientes que firmen hasta el 6 de enero de 2027 pagan la mitad del pago inicial de implementación.",
  cta: "Pedir mi descuento por WhatsApp",
  termsLink: "Ver condiciones",
  termsTitle: "Condiciones de la promoción",
  whatsappMessage: "Hola AsisAcademy, quiero el 50 % de descuento navideño en la implementación.",
  mascot: {
    label: "Haz nevar en la página",
    hint: "¡Tócame y haz nevar!",
    greeting: "¡Feliz Navidad!",
    wish: "Que en el 2027 tengas menos papeleo y más tiempo para lo tuyo.",
  },
  endedTitle: "La campaña navideña terminó",
  endedText: "Escríbenos y te contamos qué opciones tenemos para tu academia ahora.",
  terms: [
    { label: "Qué incluye", text: "50 % de descuento sobre el pago inicial de implementación. Las mensualidades se pagan a precio normal." },
    { label: "Cupos", text: "5 en total, contando juntos RYJEC, Asiscole y AsisAcademy. El cupo se confirma al firmar el contrato, por orden de firma." },
    { label: "Vigencia", text: "Del 24 de diciembre de 2026 al 6 de enero de 2027, hora de Perú, o hasta agotar los 5 cupos." },
    { label: "Precio", text: "Tu propuesta muestra el precio regular de implementación, el descuento y el precio final antes de que firmes." },
    { label: "Consultas", text: "WhatsApp 949 261 503 o contacto@ryjec.com." },
  ],
};

type Campaign = typeof es;

const en: Campaign = {
  bar: "Christmas: 50% off your implementation · first 5 clients, until January 6",
  barCta: "See the offer",
  badge: "off for Christmas",
  title: "Start the new year with a new system and pay half the implementation",
  description:
    "The first 5 clients to sign by January 6, 2027 pay half of the initial implementation fee.",
  cta: "Get my discount on WhatsApp",
  termsLink: "See the terms",
  termsTitle: "Offer terms",
  whatsappMessage: "Hello AsisAcademy, I would like the 50% Christmas discount on implementation.",
  mascot: {
    label: "Make it snow on the page",
    hint: "Tap me to make it snow!",
    greeting: "Merry Christmas!",
    wish: "May 2027 bring you less paperwork and more time for what matters.",
  },
  endedTitle: "The Christmas campaign has ended",
  endedText: "Write to us and we will tell you what options we have for your academy now.",
  terms: [
    { label: "What it covers", text: "50% off the initial implementation fee. Monthly fees are charged at the regular price." },
    { label: "Places", text: "5 in total, shared between RYJEC, Asiscole and AsisAcademy. A place is confirmed when the contract is signed, in signing order." },
    { label: "Dates", text: "From December 24, 2026 to January 6, 2027, Peru time, or until the 5 places run out." },
    { label: "Price", text: "Your proposal shows the regular implementation price, the discount and the final price before you sign." },
    { label: "Questions", text: "WhatsApp 949 261 503 or contacto@ryjec.com." },
  ],
};

const quy: Campaign = {
  bar: "Navidad: 50 % descuento implementaciónpi · ñawpaq 5 clientekunapaq, 6 enerokama",
  barCta: "Ofertata qaway",
  badge: "descuento Navidadpaq",
  title: "Musuq watapi musuq sistemawan qallariy, implementaciónpa kuskanllanta pagaspa",
  description:
    "6 enero 2027kama firmaq ñawpaq 5 clientekuna implementaciónpa qallariy pagonmanta kuskanllanta paganku.",
  cta: "Descuentoyta WhatsAppwan mañakuy",
  termsLink: "Condicioneskunata qaway",
  termsTitle: "Promociónpa condicionesnin",
  whatsappMessage: "Hola AsisAcademy, Navidad 50 % descuentota implementaciónpaq munani.",
  mascot: {
    label: "Paginapi rit'ichiy",
    hint: "¡Llamiykuway, rit'ichisun!",
    greeting: "¡Sumaq Navidad!",
    wish: "2027 watapi pisi papeleo, aswan tiempo kachun.",
  },
  endedTitle: "Navidad campaña tukurqunña",
  endedText: "Qillqawayku, academiaykipaq kunan ima opciones kasqanta willasaykiku.",
  terms: [
    { label: "Imata yaykun", text: "Implementaciónpa qallariy pagonmanta 50 % descuento. Sapa killa pagoqa precio normalwanmi." },
    { label: "Cupokuna", text: "5 llapanpi, RYJEC, Asiscole, AsisAcademy kuska yupasqa. Contratota firmaspa cupo confirmakun." },
    { label: "Haykapkama", text: "24 diciembre 2026manta 6 enero 2027kama, Perú hora, utaq 5 cupokuna tukunankama." },
    { label: "Precio", text: "Propuestaykipi precio regular, descuento, precio final rikurin, manaraq firmachkaptiyki." },
    { label: "Tapukuykuna", text: "WhatsApp 949 261 503 utaq contacto@ryjec.com." },
  ],
};

export const campaign = { es, en, quy };
