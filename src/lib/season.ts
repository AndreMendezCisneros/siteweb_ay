/**
 * Campaña navideña. Todo lo festivo (barra, luces, nieve, oferta) depende de este archivo.
 * - Se apaga solo al pasar SEASON_END.
 * - Si se agotan los 5 cupos antes, cambia OFFER_OPEN a false y vuelve a publicar.
 */
export const SEASON_END = "2027-01-06T23:59:59-05:00";
export const OFFER_OPEN = true;

export function isSeason(): boolean {
  return Date.now() <= Date.parse(SEASON_END);
}

export function isOfferLive(): boolean {
  return OFFER_OPEN && isSeason();
}
