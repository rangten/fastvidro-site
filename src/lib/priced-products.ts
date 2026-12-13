import { SITE_URL } from "./site";

export const FULL_VIDROS_PROVIDER = {
  "@type": "LocalBusiness",
  name: "Full Vidros",
  url: SITE_URL,
} as const;

export const BOX_ARTICULADO_OFFER = {
  "@type": "Offer",
  priceCurrency: "BRL",
  price: "1800.00",
  availability: "https://schema.org/InStock",
  url: `${SITE_URL}/box-de-banheiro/articulado`,
  description:
    "A partir de 12x de R$ 150,00 para a medida 0,80 x 1,90, instalado. Total a partir de R$ 1.800.",
} as const;

export const BOX_TRADICIONAL_OFFER = {
  "@type": "Offer",
  priceCurrency: "BRL",
  price: "1079.88",
  availability: "https://schema.org/InStock",
  url: `${SITE_URL}/box-de-banheiro/tradicional`,
  description:
    "A partir de 12x de R$ 89,99, colocado/instalado. Total a partir de R$ 1.079,88. Consulte sua medida.",
} as const;

export const PORTA_3_FOLHAS_OFFER = {
  "@type": "Offer",
  priceCurrency: "BRL",
  price: "1680.00",
  availability: "https://schema.org/InStock",
  url: `${SITE_URL}/portas-de-vidro/versatik`,
  description:
    "A partir de 12x de R$ 140,00 para a medida 0,80 x 2,10, instalada. Total a partir de R$ 1.680.",
} as const;

export function getPricedBoxOffer(slug: string) {
  if (slug === "articulado") return BOX_ARTICULADO_OFFER;
  if (slug === "tradicional") return BOX_TRADICIONAL_OFFER;
  return undefined;
}
