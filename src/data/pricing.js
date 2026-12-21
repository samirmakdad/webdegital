/*
  Prix du simulateur, en dirhams.
  ATTENTION : ce sont des prix d'exemple. Mettez vos vrais prix,
  puis passez EXAMPLE_PRICES à false pour retirer la mention sur le site.
  Les noms affichés sont dans src/i18n/*.json, partie "simulator".
*/
export const EXAMPLE_PRICES = true;

// base : prix de départ ; included : pages comprises ; page : prix d'une page en plus
// pages: false = le nombre de pages ne compte pas pour ce type
export const TYPES = {
  landing: { base: 2500, pages: false },
  vitrine: { base: 4000, included: 5, page: 300 },
  entreprise: { base: 8000, included: 10, page: 300 },
  ecommerce: { base: 12000, included: 10, page: 200 },
  application: { base: 20000, pages: false },
};

// without : types pour lesquels l'option est déjà comprise
export const OPTIONS = {
  languages: { price: 1500 },
  booking: { price: 2000 },
  payment: { price: 2500, without: ["ecommerce"] },
  seo: { price: 2000 },
  ai: { price: 4000 },
};

const MARGIN = 0.15;
const round = (n) => Math.round(n / 500) * 500;

export const availableOptions = (type) => Object.keys(OPTIONS).filter((o) => !OPTIONS[o].without?.includes(type));

/** Fourchette [min, max] en dirhams. */
export function estimate({ type, pages, options }) {
  const { base, included = 0, page = 0, pages: countPages = true } = TYPES[type];
  const extra = countPages ? Math.max(0, pages - included) * page : 0;
  const chosen = availableOptions(type).filter((o) => options.includes(o));
  const total = base + extra + chosen.reduce((sum, o) => sum + OPTIONS[o].price, 0);
  return [round(total * (1 - MARGIN)), round(total * (1 + MARGIN))];
}
