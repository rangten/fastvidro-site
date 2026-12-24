import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { waLink } from "@/lib/site";
import cover from "@/assets/capa-artigo-porta-cozinha-16x10.webp";
import foto1 from "@/assets/01-3-folhas-original.jpg";
import foto2 from "@/assets/artigo05-2-folhas-limpa.jpg";
import foto3 from "@/assets/artigo05-pivotante-limpa.jpg";
import foto4 from "@/assets/04-flex-fabricante.jpg";

const TITLE = "Porta de Vidro para Cozinha: Modelos e Indicações | Full Vidros";
const DESC =
  "Porta de vidro para cozinha e lavanderia em São Paulo: 3 folhas, 2 folhas, pivotante e articulada Flex. Veja qual modelo serve para o seu vão.";
const PAGE_URL = "https://www.fullvidros.com.br/blog/porta-de-vidro-para-cozinha";
const H1 = "Porta de Vidro para Cozinha: 4 Modelos que Não Roubam Espaço";

export const Route = createFileRoute("/blog_/porta-de-vidro-para-cozinha")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: new URL(cover, "https://www.fullvidros.com.br").href },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: new URL(cover, "https://www.fullvidros.com.br").href },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: H1,
          description: DESC,
          image: new URL(cover, "https://www.fullvidros.com.br").href,
          datePublished: "2026-12-23",
          author: { "@type": "Organization", name: "Full Vidros" },
          publisher: { "@type": "Organization", name: "Full Vidros" },
          mainEntityOfPage: PAGE_URL,
        }),
      },
    ],
  }),
  component: Post,
});

const linkCls = "text-primary hover:underline font-bold";
const h2Cls = "text-2xl sm:text-3xl font-black pt-6";

function Foto({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="pt-2">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl">
        <img
          width={width}
          height={height}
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
    "Olá! Li o artigo sobre porta de vidro para cozinha e gostaria de orientação e um orçamento.";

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
                alt="Porta de vidro para cozinha e lavanderia — Full Vidros"
                className="block w-full h-auto"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 lg:px-0 py-14">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider mb-5">
            <span className="text-primary">Portas de Vidro</span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> 23 de Dezembro de 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
            {H1}
          </h1>

          <div className="prose-content mt-8 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            <p>{"Cozinha integrada é bonita, mas tem hora que a gente quer separar: a lavanderia do outro lado, a bagunça da pia escondida da sala, o cheiro do almoço longe do sofá. A divisória de vidro resolve isso sem escurecer o ambiente e sem roubar espaço — e trabalho com vidros desde 1991, então vou ser direto sobre o que ela faz e o que ela não faz."}</p>

            <p>{"Primeiro, a verdade que muita loja não conta: divisória de vidro é para separação de ambiente. Ela não tem vedação total de gordura nem de cheiro — sempre passa um pouco pelas frestas de correr e de abrir. O que ela entrega é privacidade visual, organização e luz passando de um lado para o outro, principalmente com vidro jateado, como nas fotos deste artigo. Dito isso, são quatro modelos que eu instalo, e cada um serve para uma situação."}</p>

            <h2 className={h2Cls}>{"Porta 3 folhas: passagem maior"}</h2>

            <p>{"É o modelo da foto de capa: 1 folha fixa e 2 de correr, que se recolhem atrás da fixa. A vantagem é a passagem maior que ela abre — e isso faz diferença prática: dá para passar a máquina de lavar sem precisar desmontar a porta. Quem já teve que tirar porta do trilho para trocar eletrodoméstico sabe o valor disso. Para vão de cozinha e lavanderia onde passa móvel ou máquina, é o modelo que eu indico. A "}<Link to="/portas-de-vidro/versatik" className={linkCls}>{"porta de vidro 3 folhas"}</Link>{" parte de 12x de R$ 140 (total de R$ 1.680, na medida de 0,80 x 2,10 m, instalada)."}</p>

            <Foto src={foto1} width={1199} height={1600} alt="Porta de vidro jateado 3 folhas, 1 fixa e 2 de correr, separando cozinha e lavanderia em São Paulo" caption="Porta 3 folhas em vidro jateado: 1 fixa e 2 de correr, com passagem maior entre cozinha e lavanderia — instalação Full Vidros." />

            <h2 className={h2Cls}>{"Porta 2 folhas: a tradicional e mais econômica"}</h2>

            <p>{"1 folha fixa e 1 de correr: é a montagem tradicional da porta de correr e o valor mais econômico dos quatro modelos. Abre metade do vão, não ocupa espaço de giro e resolve a maioria das divisórias de cozinha e lavanderia. Na foto, a bandeira fixa em cima fecha o vão até o teto. Se o orçamento está apertado e a passagem de metade do vão atende, é ela."}</p>

            <Foto src={foto2} width={1063} height={1920} alt="Porta de vidro jateado 2 folhas, 1 fixa e 1 de correr, com bandeira superior, em São Paulo" caption="Porta 2 folhas, 1 fixa e 1 de correr, com bandeira fixa em cima — instalação Full Vidros." />

            <h2 className={h2Cls}>{"Porta pivotante: para substituir a de madeira"}</h2>

            <p>{"1 folha de abrir, pivotante, com puxador. É o modelo para substituir portas de madeira em vãos de até 1,00 m: você troca a folha de madeira por vidro jateado, ganha luz e leveza visual, e a porta continua abrindo do mesmo jeito que você já está acostumado. Precisa do espaço de giro livre, como qualquer porta de abrir."}</p>

            <Foto src={foto3} width={1216} height={1968} alt="Porta pivotante de vidro jateado com puxador, substituindo porta de madeira em vão de até 1 metro" caption="Porta pivotante de vidro jateado com bandeira superior — instalação Full Vidros." />

            <h2 className={h2Cls}>{"Porta articulada Flex: para aberturas pequenas"}</h2>

            <p>{"A articulada dobra sobre si mesma, como uma sanfona de vidro. É o modelo para aberturas pequenas, onde nem a de correr nem a de abrir funcionam bem: ela se recolhe ocupando quase nada do vão. Na foto do fabricante, ela aparece aberta na entrada de uma lavanderia — repare como sobra passagem mesmo num vão estreito."}</p>

            <Foto src={foto4} width={750} height={740} alt="Porta articulada Flex de vidro jateado aberta em vão pequeno de lavanderia" caption="Porta articulada Flex, perfeita para pequenos espaços — imagem do fabricante Ideia Glass." />

            <h2 className={h2Cls}>{"Qual modelo serve para o seu vão?"}</h2>

            <p>{"Resumindo do jeito que eu falo no orçamento: passagem maior e máquina de lavar passando, 3 folhas. Economia e montagem tradicional, 2 folhas. Trocar a porta de madeira mantendo o abrir, pivotante em vão de até 1,00 m. Abertura pequena e sem espaço, articulada Flex. E em todos os casos, vidro jateado quando a ideia é esconder a lavanderia sem perder a luz — o mesmo cuidado que a gente tem no "}<Link to="/box-de-banheiro" className={linkCls}>{"box de banheiro"}</Link>{" e nos "}<Link to="/espelhos-led" className={linkCls}>{"espelhos com LED"}</Link>{"."}</p>

            <p><strong>{"Quer separar sua cozinha ou lavanderia?"}</strong>{" Chame no WhatsApp (11) 99023-8648, mande uma foto e a medida aproximada do vão que eu retorno com a indicação do modelo e o orçamento sem compromisso. Atendemos toda a capital e a Grande São Paulo, com instalação própria."}</p>

            <h2 className={h2Cls}>{"Perguntas frequentes"}</h2>

            <p><strong>{"Porta de vidro segura cheiro e gordura da cozinha?"}</strong>{" Não totalmente. Divisória de vidro é separação de ambiente: ela dá privacidade visual e organiza os espaços, mas não tem vedação total de gordura e cheiro. Para cheiro, o que resolve é coifa ou depurador bem dimensionado."}</p>

            <p><strong>{"Qual porta abre mais passagem?"}</strong>{" A de 3 folhas, com 1 fixa e 2 de correr: as folhas se recolhem e a passagem fica maior — inclusive para passar a máquina de lavar sem desmontar a porta."}</p>

            <p><strong>{"Qual é a mais barata?"}</strong>{" A de 2 folhas, montagem tradicional de correr, é o valor mais econômico. A 3 folhas parte de 12x de R$ 140 (total de R$ 1.680, 0,80 x 2,10 m, instalada), e para pagamento à vista temos desconto especial sobre o total parcelado, negociado caso a caso."}</p>

            <p><strong>{"Dá para trocar minha porta de madeira por vidro?"}</strong>{" Sim, com a pivotante, em vãos de até 1,00 m. Ela abre como a porta atual, só que em vidro jateado, deixando a luz passar."}</p>

            <p><strong>{"Atendem quais regiões?"}</strong>{" Toda a capital de São Paulo e a Grande SP, com instalação própria."}</p>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Orçamento sem compromisso
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">Fale agora com a Full Vidros</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Mande uma foto da cozinha ou lavanderia e receba a orientação e o orçamento,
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
