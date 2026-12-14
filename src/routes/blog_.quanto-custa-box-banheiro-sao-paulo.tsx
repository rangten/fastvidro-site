import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { waLink } from "@/lib/site";
import cover from "@/assets/capa-artigo-quanto-custa-box-16x10.webp";
import fotoBox3FolhasTeto from "@/assets/artigo01-box-3-folhas-teto.webp";
import fotoSecureBox from "@/assets/artigo01-box-secure-box.webp";
import fotoPorta3Folhas from "@/assets/artigo01-porta-3-folhas.webp";

const TITLE = "Quanto Custa um Box de Banheiro em SP? Preços 2026 | Full Vidros";
const DESC =
  "Veja quanto custa um box de banheiro sob medida em São Paulo: preços a partir de 12x de R$ 89,99 instalado, o que muda o valor e como pedir orçamento sem compromisso.";

export const Route = createFileRoute(
  "/blog_/quanto-custa-box-banheiro-sao-paulo",
)({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: cover },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: cover },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.fullvidros.com.br/blog/quanto-custa-box-banheiro-sao-paulo",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Quanto Custa um Box de Banheiro em São Paulo?",
          description: DESC,
          image: cover,
          datePublished: "2026-12-14",
          author: { "@type": "Organization", name: "Full Vidros" },
          publisher: { "@type": "Organization", name: "Full Vidros" },
          mainEntityOfPage:
            "https://www.fullvidros.com.br/blog/quanto-custa-box-banheiro-sao-paulo",
        }),
      },
    ],
  }),
  component: Post,
});

function Post() {
  const message =
    "Olá! Li o artigo sobre quanto custa um box de banheiro em São Paulo e quero um orçamento.";

  return (
    <SiteLayout>
      <article className="bg-background">
        {/* Capa */}
        <div className="bg-ink">
          <div className="mx-auto max-w-5xl px-4 lg:px-8 pt-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-foreground/70 hover:text-primary transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Voltar para o Blog
            </Link>
            <div className="mt-6 overflow-hidden rounded-xl">
              <img
                width={1200}
                height={630}
                src={cover}
                alt="Quanto custa um box de banheiro em São Paulo - preços Full Vidros"
                className="block w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Corpo */}
        <div className="mx-auto max-w-3xl px-4 lg:px-0 py-14">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider mb-5">
            <span className="text-primary">Box de Banheiro • Preços</span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> 14 de Dezembro de 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
            Quanto Custa um Box de Banheiro em São Paulo?
          </h1>

          <div className="prose-content mt-8 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            <p>
              Se você está reformando o banheiro, a primeira pergunta é sempre
              a mesma:{" "}
              <strong>
                quanto custa um{" "}
                <Link
                  to="/box-de-banheiro"
                  className="text-primary hover:underline font-bold"
                >
                  box de banheiro
                </Link>
                ?
              </strong>{" "}
              A resposta honesta é: depende da medida, do modelo e do acabamento
              — mas dá para ter uma referência bem clara antes de pedir
              orçamento. Neste artigo eu mostro os preços reais de partida aqui
              na Full Vidros, o que faz o valor subir ou descer e como não cair
              em pegadinha de preço anunciado sem instalação.
            </p>

            <h2 className="text-2xl sm:text-3xl font-black pt-6">
              Preços de partida (box instalado, em São Paulo)
            </h2>
            <p>Estes são os valores "a partir de" que praticamos hoje, já com instalação:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong>Box de vidro incolor 8mm, kit preto</strong> — a partir
                de <strong>12x de R$ 89,99</strong> (total a partir de
                R$ 1.079,88), colocado.
              </li>
              <li>
                <strong>
                  <Link
                    to="/box-de-banheiro/articulado"
                    className="text-primary hover:underline font-bold"
                  >
                    Box articulado
                  </Link>
                </strong>{" "}
                — a partir de <strong>12x de R$ 150</strong> (total a partir de
                R$ 1.800) para a medida de 0,80 x 1,90. É o modelo que mais
                ganha passagem em banheiro pequeno.
              </li>
              <li>
                <strong>
                  <Link
                    to="/portas-de-vidro/versatik"
                    className="text-primary hover:underline font-bold"
                  >
                    Porta de vidro 3 folhas (linha Versatik Premium)
                  </Link>
                </strong>{" "}
                — a partir de <strong>12x de R$ 140</strong> (total a partir de
                R$ 1.680) para 0,80 x 2,10, com abertura de até 66% do vão.
              </li>
            </ul>
            <p>
              <strong>
                E para pagamento à vista, temos desconto especial
              </strong>{" "}
              sobre o valor total parcelado — muita gente prefere fechar assim e
              economizar. No orçamento eu mostro os dois cenários lado a lado: à
              vista com desconto ou em até 12x no cartão, para você escolher o
              que cabe melhor no bolso.
            </p>
            <p>
              Repare que eu mostro a parcela e o total. Desconfie de anúncio que
              só mostra um número pequeno sem dizer se é parcela, se inclui
              instalação e para qual medida vale.
            </p>

            {/* Imagem interna 1 */}
            <figure className="pt-2">
              <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl">
                <img
                  width={585}
                  height={1040}
                  src={fotoBox3FolhasTeto}
                  alt="Box de banheiro 3 folhas até o teto instalado na Vila Mazzei, Zona Norte de São Paulo"
                  className="block w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground text-center">
                Box 3 folhas até o teto instalado pela Full Vidros na Vila
                Mazzei.
              </figcaption>
            </figure>

            <h2 className="text-2xl sm:text-3xl font-black pt-6">
              O que faz o preço do box mudar?
            </h2>
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong>Medida do vão.</strong> Quanto maior a largura e a
                altura, mais vidro e mais ferragem. Box até o teto, por exemplo,
                custa mais que o padrão de 1,90m — em compensação segura o vapor
                e deixa o banheiro mais bonito.
              </li>
              <li>
                <strong>Modelo.</strong> Tradicional de correr é o mais em
                conta.{" "}
                <Link
                  to="/box-de-banheiro/articulado"
                  className="text-primary hover:underline font-bold"
                >
                  Articulado
                </Link>
                ,{" "}
                <Link
                  to="/box-de-banheiro/flex"
                  className="text-primary hover:underline font-bold"
                >
                  Flex
                </Link>
                ,{" "}
                <Link
                  to="/box-de-banheiro/elegance"
                  className="text-primary hover:underline font-bold"
                >
                  Elegance com roldanas aparentes
                </Link>{" "}
                e sistemas de 3 folhas têm ferragens mais sofisticadas e custam
                mais.
              </li>
              <li>
                <strong>Cor e tipo do vidro.</strong> Incolor é o padrão. Fumê,
                verde e bronze têm acréscimo. Vidro de 10mm custa mais que o de
                8mm.
              </li>
              <li>
                <strong>Kit e acabamento.</strong> Kit preto, cromado ou aço
                inox mudam o valor final.
              </li>
              <li>
                <strong>Película de segurança.</strong> Nosso{" "}
                <Link
                  to="/box-de-banheiro/secure-box"
                  className="text-primary hover:underline font-bold"
                >
                  Secure Box
                </Link>{" "}
                leva película antiestilhaço: se o vidro quebrar, os cacos ficam
                presos na película em vez de cair no chão do banheiro. É um
                acréscimo pequeno perto da segurança que entrega, principalmente
                em casa com criança e idoso.
              </li>
            </ol>

            {/* Imagem interna 2 */}
            <figure className="pt-2">
              <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl">
                <img
                  width={960}
                  height={1280}
                  src={fotoSecureBox}
                  alt="Box até o teto com película de segurança Secure Box e kit preto reto no Jardim França"
                  className="block w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground text-center">
                Secure Box com película antiestilhaço, kit preto reto e puxador
                H — Jardim França.
              </figcaption>
            </figure>

            <h2 className="text-2xl sm:text-3xl font-black pt-6">
              Box sob medida ou box pronto de loja?
            </h2>
            <p>
              Box pronto de loja parece barato na prateleira, mas ele vem em
              medidas fixas. Se o seu vão não bate exatamente com a medida do
              kit, sobra fresta, vaza água e a instalação vira gambiarra — e
              normalmente a instalação não está incluída no preço. O box sob
              medida é feito para o seu banheiro, com medição técnica, vidro
              temperado cortado na medida exata e instalação profissional. Na
              conta final, com instalação incluída, a diferença costuma ser bem
              menor do que parece — e o acabamento é outro nível.
            </p>

            {/* Imagem interna 3 */}
            <figure className="pt-2">
              <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl">
                <img
                  width={1376}
                  height={1856}
                  src={fotoPorta3Folhas}
                  alt="Porta de vidro 3 folhas com película espelhada instalada no Morumbi"
                  className="block w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground text-center">
                Porta de vidro 3 folhas com abertura de 60% do vão — instalação
                no Morumbi.
              </figcaption>
            </figure>

            <h2 className="text-2xl sm:text-3xl font-black pt-6">
              Como pedir um orçamento sem compromisso
            </h2>
            <p>
              Meça a largura do vão onde o box vai ficar (se não souber medir,
              eu te ensino pelo WhatsApp em dois minutos) e me mande a medida e
              uma foto do banheiro. Eu retorno com o valor fechado, já com
              instalação, e as condições em até 12x. Atendemos toda a capital e
              a Grande São Paulo, com instalação própria.
            </p>
            <p>
              Trabalho com vidros desde 1991 e já vi de tudo nesse ramo: o box
              mais barato quase sempre sai caro quando vaza, trava ou precisa
              ser refeito. Preço justo, medida certa e instalação bem feita é o
              que faz o box durar anos sem dor de cabeça.
            </p>
            <p>
              <strong>Quer saber o preço do seu box?</strong> Chame no WhatsApp
              (11) 99023-8648 e mande a medida e a foto do banheiro.
            </p>

            <h2 className="text-2xl sm:text-3xl font-black pt-6">
              Perguntas frequentes
            </h2>
            <h3 className="text-xl sm:text-2xl font-black pt-4">
              O preço inclui instalação?
            </h3>
            <p>
              Nos valores acima, sim: são preços de box colocado/instalado em
              São Paulo para as medidas de referência. O orçamento final confirma
              tudo por escrito.
            </p>
            <h3 className="text-xl sm:text-2xl font-black pt-4">
              Vocês parcelam?
            </h3>
            <p>
              Sim, em até 12x no cartão, como nos exemplos deste artigo. E para
              pagamento à vista temos desconto especial sobre o total parcelado.
            </p>
            <h3 className="text-xl sm:text-2xl font-black pt-4">
              Quanto tempo leva para instalar?
            </h3>
            <p>
              Depois da medição e da fabricação do vidro sob medida, a instalação
              em si é rápida e limpa, feita pela nossa própria equipe. O prazo
              total é combinado no orçamento.
            </p>
            <h3 className="text-xl sm:text-2xl font-black pt-4">
              Atendem quais regiões?
            </h3>
            <p>Toda a capital de São Paulo e a Grande SP.</p>
          </div>

          {/* CTA WhatsApp */}
          <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Orçamento sem compromisso
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">
              Fale agora com a Full Vidros
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Mande a medida e uma foto do banheiro e receba o valor fechado, já
              com instalação, em até 12x no cartão.
            </p>
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-base font-bold uppercase tracking-wide text-whatsapp-foreground shadow-ink hover:scale-105 transition"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
