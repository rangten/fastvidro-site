import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { waLink } from "@/lib/site";
import cover from "@/assets/capa-artigo-envidracamento-sacada-16x10.webp";
import fotoSacada1 from "@/assets/artigo02-sacada-city-america-1.webp";
import fotoSacada2 from "@/assets/artigo02-sacada-city-america-2.webp";
import fotoSacada3 from "@/assets/artigo02-sacada-city-america-3.webp";

const TITLE = "Envidraçamento de Sacada em SP: Preço e Regras | Full Vidros";
const DESC =
  "Envidraçamento de sacada sob medida em São Paulo: o que forma o preço, como funciona o sistema retrátil, o que o condomínio exige e como pedir orçamento.";
const URL = "https://www.fullvidros.com.br/blog/envidracamento-de-sacada-sao-paulo";
const H1 = "Envidraçamento de Sacada em São Paulo: Preço, Prazo e Regras do Condomínio";

export const Route = createFileRoute("/blog_/envidracamento-de-sacada-sao-paulo")({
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
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: H1,
          description: DESC,
          image: cover,
          datePublished: "2026-12-16",
          author: { "@type": "Organization", name: "Full Vidros" },
          publisher: { "@type": "Organization", name: "Full Vidros" },
          mainEntityOfPage: URL,
        }),
      },
    ],
  }),
  component: Post,
});

const linkCls = "text-primary hover:underline font-bold";
const h2Cls = "text-2xl sm:text-3xl font-black pt-6";
const h3Cls = "text-xl sm:text-2xl font-black pt-4";

function Foto({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="pt-2">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl">
        <img
          width={576}
          height={1024}
          src={src}
          alt={alt}
          className="block w-full h-auto"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground text-center">{caption}</figcaption>
    </figure>
  );
}

function Post() {
  const message =
    "Olá! Li o artigo sobre envidraçamento de sacada em São Paulo e quero um orçamento.";

  return (
    <SiteLayout>
      <article className="bg-background">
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
                width={1280}
                height={800}
                src={cover}
                alt="Envidraçamento de sacada em São Paulo - Full Vidros"
                className="block w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 lg:px-0 py-14">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider mb-5">
            <span className="text-primary">Projetos • Sacadas</span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> 16 de Dezembro de 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
            {H1}
          </h1>

          <div className="prose-content mt-8 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            <p>
              Fechar a sacada com vidro é uma das reformas que mais mudam um apartamento em São
              Paulo: a sacada vira sala de estar, home office ou espaço gourmet, protegida de chuva,
              vento, poeira e do barulho da rua. Neste artigo eu explico como funciona o{" "}
              <Link to="/projetos/fechamento-sacada" className={linkCls}>
                envidraçamento de sacada
              </Link>
              , o que forma o preço, quanto tempo leva e o que o condomínio costuma exigir antes da
              instalação.
            </p>

            <h2 className={h2Cls}>Como funciona o sistema retrátil</h2>
            <p>
              No sistema que instalamos, as folhas de vidro deslizam por trilhos e se articulam num
              canto da sacada. Isso permite abrir tudo nos dias de calor, abrir só um pedaço para
              ventilar ou fechar completamente quando chove. Com vedação bem feita, o fechamento
              segura vento, chuva e poeira e ainda reduz bastante o ruído externo — quem mora em
              avenida movimentada sente a diferença no primeiro dia.
            </p>

            <Foto
              src={fotoSacada1}
              alt="Envidraçamento de sacada com sistema retrátil instalado no City América"
              caption="Sacada envidraçada no City América, Zona Oeste de São Paulo — folhas de vidro que deslizam e se articulam no canto."
            />

            <h2 className={h2Cls}>O que forma o preço do envidraçamento</h2>
            <p>
              Não existe preço único de sacada, e desconfie de quem passa valor fechado sem medir. O
              que muda o orçamento:
            </p>
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong>Medidas da sacada.</strong> Largura, altura e o formato (reta, em L, com
                canto arredondado) definem a quantidade de vidro e de folhas.
              </li>
              <li>
                <strong>Tipo e espessura do vidro.</strong> Vidro temperado ou laminado, incolor ou
                com película, mudam o valor e o desempenho acústico e térmico.
              </li>
              <li>
                <strong>Sistema e ferragens.</strong> Trilhos, roldanas e travas de qualidade são o
                que faz a folha deslizar suave por anos, sem travar nem fazer barulho.
              </li>
              <li>
                <strong>Condições do prédio.</strong> Andar, acesso para subir o vidro e estado do
                guarda-corpo e da alvenaria entram na conta da instalação.
              </li>
            </ol>
            <p>
              Por isso o orçamento certo é sempre depois da medição técnica: eu meço, mostro o valor
              fechado com instalação e as condições em até 12x no cartão — e para pagamento à vista
              temos desconto especial sobre o total parcelado, negociado caso a caso.
            </p>

            <Foto
              src={fotoSacada2}
              alt="Detalhe das folhas de vidro do envidraçamento de sacada no City América"
              caption="Detalhe das folhas e do guarda-corpo — instalação no City América."
            />

            <h2 className={h2Cls}>O que o condomínio exige</h2>
            <p>
              Antes de fechar a sacada, confira as regras do seu prédio. A maioria dos condomínios em
              São Paulo tem um padrão aprovado para a fachada: cor e tipo de vidro, cor dos perfis e
              o sistema permitido, para o prédio não ficar cada apartamento de um jeito. O caminho
              seguro é: pedir a regra/padrão na administração ou com o síndico, mandar para mim junto
              com as medidas e eu monto o projeto dentro do padrão aprovado. Instalar fora do padrão
              pode gerar notificação e até obrigação de remover — é um cuidado simples que evita dor
              de cabeça.
            </p>

            <h2 className={h2Cls}>Prazo: da medição à instalação</h2>
            <p>
              Depois da medição e da aprovação do orçamento, o vidro é fabricado sob medida para a
              sua sacada. A instalação em si é feita pela nossa própria equipe, com o cuidado que
              trabalho em altura e em apartamento ocupado exige. O prazo total é combinado por
              escrito no orçamento, sem surpresa.
            </p>

            <Foto
              src={fotoSacada3}
              alt="Sacada envidraçada ampla com vista livre no City América"
              caption="Sacada fechada com vidro, sem perder a vista — City América, São Paulo."
            />

            <h2 className={h2Cls}>Vale a pena envidraçar a sacada?</h2>
            <p>
              Na prática, é ganhar um cômodo sem mudar de apartamento: mais espaço útil, menos
              sujeira dentro de casa, proteção para móveis e plantas e um ambiente a mais para
              trabalhar ou receber gente. Somado a um{" "}
              <Link to="/espelhos" className={linkCls}>
                espelho sob medida
              </Link>{" "}
              ou a uma{" "}
              <Link to="/portas-de-vidro" className={linkCls}>
                porta de vidro
              </Link>{" "}
              bem escolhida, a sacada envidraçada muda a cara do apartamento.
            </p>
            <p>
              Trabalho com vidros desde 1991 e já vi muita sacada fechada com sistema barato travar,
              vazar e fazer barulho em poucos meses. Vidro certo, ferragem boa e instalação bem feita
              é o que faz o fechamento durar anos abrindo e fechando macio.
            </p>
            <p>
              <strong>Quer saber quanto fica a sua sacada?</strong> Chame no WhatsApp (11)
              99023-8648, mande uma foto da sacada e as medidas aproximadas que eu retorno com a
              orientação e o orçamento sem compromisso. Atendemos toda a capital e a Grande São
              Paulo.
            </p>

            <h2 className={h2Cls}>Perguntas frequentes</h2>
            <h3 className={h3Cls}>Preciso de autorização do condomínio?</h3>
            <p>
              Na maioria dos prédios, sim: existe um padrão de fachada aprovado. Peça a regra na
              administração e me envie — monto o projeto dentro do padrão.
            </p>
            <h3 className={h3Cls}>O sistema abre totalmente?</h3>
            <p>
              Sim. As folhas deslizam e se articulam num canto, então você abre tudo, abre um pedaço
              ou fecha completamente.
            </p>
            <h3 className={h3Cls}>Vocês parcelam?</h3>
            <p>
              Sim, em até 12x no cartão. E para pagamento à vista temos desconto especial sobre o
              total parcelado.
            </p>
            <h3 className={h3Cls}>Atendem quais regiões?</h3>
            <p>Toda a capital de São Paulo e a Grande SP, com instalação própria.</p>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Orçamento sem compromisso
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">Fale agora com a Full Vidros</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Mande uma foto da sacada e as medidas aproximadas e receba a orientação e o orçamento,
              em até 12x no cartão.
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
