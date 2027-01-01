import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ZonaBoxPage, faqJsonLd } from "@/components/ZonaBoxPage";
import hero from "@/assets/box-banheiro-hero-real.webp";
import flexCover from "@/assets/flex-cover.webp";
import flex1 from "@/assets/flex-1.webp";
import flex2 from "@/assets/flex-2.webp";
import eleganceCover from "@/assets/elegance-cover.webp";

const FAQ = [
  { q: "Quais bairros da Zona Oeste a Full Vidros atende?", a: "Atendemos Pinheiros, Perdizes, Lapa, Vila Madalena, Alto de Pinheiros, Pompéia, Butantã, Vila Leopoldina, Jaguaré e Barra Funda, além de outras regiões da capital e da Grande SP." },
  { q: "O que é o Secure Box?", a: "O Secure Box tem película anti-estilhaço aplicada no vidro do box. Em caso de quebra, a película ajuda a reter os fragmentos, reforçando a segurança do banheiro." },
  { q: "Qual é o prazo para instalação do box na Zona Oeste?", a: "O prazo oficial é a partir de 10 dias úteis. O atendimento confirma o prazo do projeto após a análise das medidas e do modelo escolhido." },
  { q: "A medição é gratuita?", a: "A medição é gratuita somente após a aprovação do orçamento. Antes da aprovação, nossa equipe orienta sobre modelos e condições pelo WhatsApp." },
  { q: "O box articulado Flex serve para banheiro pequeno?", a: "Sim. O modelo Flex dobra as folhas de vidro para dentro do vão, liberando circulação e sendo indicado para banheiros compactos da Zona Oeste." },
];

export const Route = createFileRoute("/box-de-vidro-zona-oeste")({
  head: () => ({
    meta: [
      { title: "Box de Vidro na Zona Oeste de São Paulo | Full Vidros" },
      { name: "description", content: "Box de vidro sob medida na Zona Oeste de São Paulo, com Secure Box, instalação própria e prazo a partir de 10 dias úteis. Solicite orçamento." },
      { property: "og:title", content: "Box de Vidro na Zona Oeste de São Paulo | Full Vidros" },
      { property: "og:description", content: "Box de vidro sob medida na Zona Oeste de São Paulo, com Secure Box, instalação própria e prazo a partir de 10 dias úteis. Solicite orçamento." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.fullvidros.com.br/box-de-vidro-zona-oeste" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.fullvidros.com.br/box-de-vidro-zona-oeste" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQ)) }],
  }),
  component: () => (
    <SiteLayout>
      <ZonaBoxPage
        eyebrow="Zona Oeste — São Paulo"
        h1="BOX DE VIDRO NA ZONA OESTE DE SÃO PAULO"
        subtitle="Box de vidro sob medida, Secure Box e instalação própria na Zona Oeste de São Paulo."
        heroImage={hero}
        heroContain
        heroImageWidth={810}
        heroImageHeight={1012}
        bairros={["Pinheiros", "Perdizes", "Lapa", "Vila Madalena", "Alto de Pinheiros", "Pompéia", "Butantã", "Vila Leopoldina", "Jaguaré", "Barra Funda"]}
        intro={
          <>
            A Full Vidros atende a Zona Oeste com box de vidro sob medida, instalação própria e
            atendimento para diferentes projetos. O responsável pela empresa atua no ramo de vidros
            desde 1991. Conheça também nossa{" "}
            <Link
              to="/vidracaria-zona-oeste"
              className="font-semibold text-primary underline underline-offset-4"
            >
              página de vidraçaria na Zona Oeste
            </Link>
            .
          </>
        }
        differentials={[
          {
            title: "Secure Box: película anti-estilhaço",
            text: (
              <>
                Diferencial de segurança com película anti-estilhaço aplicada no box, que ajuda a
                reter fragmentos em caso de quebra.{" "}
                <Link
                  to="/box-de-banheiro/secure-box"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Conheça o Secure Box
                </Link>
                .
              </>
            ),
          },
          { title: "Box articulado Flex", text: "Folhas que se dobram para dentro do vão, liberando circulação em banheiros pequenos." },
          { title: "Prazo e medição", text: "Prazo oficial a partir de 10 dias úteis. A medição é gratuita somente após a aprovação do orçamento." },
        ]}
        gallery={[
          { src: flexCover, alt: "box-de-vidro-articulado-zona-oeste" },
          { src: flex1, alt: "box-de-vidro-articulado-zona-oeste" },
          { src: flex2, alt: "box-de-vidro-articulado-zona-oeste" },
          { src: eleganceCover, alt: "box-de-vidro-articulado-zona-oeste" },
        ]}
        ctaLabel="Falar com Atendente — Zona Oeste"
        waMessage="Olá! Gostaria de um orçamento de box de vidro para a Zona Oeste."
        faq={FAQ}
        galleryContain
        faqTitle="Perguntas Frequentes"
        finalCtaTitle="Solicite um orçamento para seu box"
      />
    </SiteLayout>
  ),
});
