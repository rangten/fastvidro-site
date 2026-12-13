import { describe, expect, test } from "vitest";
import {
  BOX_ARTICULADO_OFFER,
  BOX_TRADICIONAL_OFFER,
  getPricedBoxOffer,
  PORTA_3_FOLHAS_OFFER,
} from "./priced-products";

describe("preços estruturados", () => {
  test("Box Articulado usa o total a partir de R$ 1.800", () => {
    expect(BOX_ARTICULADO_OFFER).toEqual({
      "@type": "Offer",
      priceCurrency: "BRL",
      price: "1800.00",
      availability: "https://schema.org/InStock",
      url: "https://www.fullvidros.com.br/box-de-banheiro/articulado",
      description:
        "A partir de 12x de R$ 150,00 para a medida 0,80 x 1,90, instalado. Total a partir de R$ 1.800.",
    });
  });

  test("Box Tradicional usa o total a partir de R$ 1.079,88", () => {
    expect(BOX_TRADICIONAL_OFFER).toEqual({
      "@type": "Offer",
      priceCurrency: "BRL",
      price: "1079.88",
      availability: "https://schema.org/InStock",
      url: "https://www.fullvidros.com.br/box-de-banheiro/tradicional",
      description:
        "A partir de 12x de R$ 89,99, colocado/instalado. Total a partir de R$ 1.079,88. Consulte sua medida.",
    });
  });

  test("Porta 3 Folhas usa o total a partir de R$ 1.680", () => {
    expect(PORTA_3_FOLHAS_OFFER).toEqual({
      "@type": "Offer",
      priceCurrency: "BRL",
      price: "1680.00",
      availability: "https://schema.org/InStock",
      url: "https://www.fullvidros.com.br/portas-de-vidro/versatik",
      description:
        "A partir de 12x de R$ 140,00 para a medida 0,80 x 2,10, instalada. Total a partir de R$ 1.680.",
    });
  });

  test("somente Articulado e Tradicional têm preço no catálogo de box", () => {
    const models = [
      "articulado",
      "3-folhas",
      "flex",
      "piso-teto",
      "tradicional",
      "secure-box",
      "elegance",
      "de-abrir",
    ];
    expect(models.filter((slug) => getPricedBoxOffer(slug) !== undefined)).toEqual([
      "articulado",
      "tradicional",
    ]);
  });
});
