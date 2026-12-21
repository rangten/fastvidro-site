import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { waLink } from "@/lib/site";
import cover from "@/assets/capa-artigo-box-ate-o-teto-16x10.webp";
import fotoRose from "@/assets/artigo04-box-rose-city-america-limpa.jpg";
import fotoPreto from "@/assets/artigo04-box-preto-city-america-limpa.jpg";

const TITLE = "Box Até o Teto: Quando Vale a Pena | Full Vidros";
const DESC =
  "Box de banheiro até o teto em São Paulo: só vale com janela dentro do box, para o vapor não dissipar. Veja quando usar, cuidados e acabamentos.";
const PAGE_URL = "https://www.fullvidros.com.br/blog/box-ate-o-teto-quando-vale-a-pena";
const H1 = "Box Até o Teto: Quando Vale a Pena (e Quando Não)";

export const Route = createFileRoute("/blog_/box-ate-o-teto-quando-vale-a-pena")({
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
          datePublished: "2026-12-21",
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
    "Olá! Li o artigo sobre box até o teto e gostaria de orientação e um orçamento.";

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
                alt="Box até o teto: quando vale a pena — Full Vidros"
                className="block w-full h-auto"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 lg:px-0 py-14">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider mb-5">
            <span className="text-primary">Box de Banheiro</span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> 21 de Dezembro de 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
            {H1}
          </h1>

          <div className="prose-content mt-8 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            <p>{"O "}<Link to="/box-de-banheiro" className={linkCls}>{"box de banheiro"}</Link>{" até o teto virou desejo de muita reforma: fecha o banho por inteiro, segura o vapor e deixa o banheiro com cara de spa. Mas ele não serve para todo banheiro. Trabalho com vidros desde 1991 e a regra que eu uso é simples: box até o teto só quando existe janela dentro da área do box. Sem janela, ele vira problema. Neste artigo eu explico o porquê e quando ele realmente vale a pena."}</p>

            <h2 className={h2Cls}>{"O vapor fica dentro do box"}</h2>

            <p>{"Num box comum, com altura padrão, o vapor do banho quente sobe, passa por cima do vidro e se espalha pelo banheiro inteiro: espelho embaçado, parede suando e aquela sensação de banho que esfria rápido."}</p>

            <p>{"No box até o teto, o vapor fica preso dentro da área do banho. O ambiente do chuveiro esquenta mais, o banho fica mais confortável — principalmente no inverno — e o resto do banheiro fica seco: espelho limpo, bancada seca e menos umidade atacando rejunte, armário e pintura."}</p>

            <Foto src={fotoRose} width={1376} height={1856} alt="Box frontal até o teto, kit reto rosé neutro e película de segurança Secure Box, com janela dentro do box, instalado no City América, São Paulo" caption="Box frontal até o teto, kit reto rosé neutro e Secure Box, com a janela dentro do box — instalação Full Vidros no City América." />

            <h2 className={h2Cls}>{"Por que só com janela dentro do box"}</h2>

            <p>{"Se o vapor fica preso, ele precisa de uma saída controlada — e essa saída é a janela. Com janela dentro do box, você abre depois do banho e o vapor sai direto para fora, sem passar pelo banheiro. Durante o banho, janela fechada e vapor trabalhando a seu favor."}</p>

            <p>{"Sem janela, o vapor não tem para onde ir: condensa no teto e nas paredes de dentro do box, escorre, e com o tempo vira mofo no rejunte e no silicone. Nesse caso, o box de altura padrão é a escolha certa, porque o vapor se dissipa pelo banheiro e sai pela janela ou pelo exaustor."}</p>

            <p>{"Resumindo: janela dentro do box, pode fechar até o teto. Sem janela, não feche."}</p>

            <h2 className={h2Cls}>{"Quando o box é feito sob medida"}</h2>

            <p>{"Nem todo box precisa ser sob medida — o box padrão resolve a maioria dos vãos retos e regulares. O sob medida entra em ocasiões específicas: quando o box vai até o teto, como neste caso, ou quando existe algum recorte, desnível ou parede fora de prumo que impede o uso do box padrão. É a medição no seu vão que define isso, não a etiqueta de uma loja."}</p>

            <h2 className={h2Cls}>{"Acabamento também é sob medida"}</h2>

            <p>{"Fechar até o teto não significa abrir mão do visual. Nas fotos deste artigo, do mesmo apartamento no City América, os dois banheiros ganharam box frontal até o teto com kit reto: um no rosé neutro, outro no preto. Os dois com a película de segurança "}<Link to="/box-de-banheiro/secure-box" className={linkCls}>{"Secure Box"}</Link>{", que segura os fragmentos presos se o vidro quebrar. O acabamento do kit muda completamente a cara do banheiro — e é escolhido com você, no orçamento."}</p>

            <Foto src={fotoPreto} width={1376} height={1856} alt="Box frontal até o teto, kit reto preto e película de segurança Secure Box, com janela dentro do box, instalado no City América, São Paulo" caption="O mesmo apartamento, outro acabamento: box até o teto com kit reto preto e Secure Box — instalação Full Vidros no City América." />

            <h2 className={h2Cls}>{"Cuidados antes de fechar até o teto"}</h2>

            <p>{"Antes de decidir, confira três coisas: a janela fica mesmo dentro da área do box e abre sem bater no vidro; o teto e as paredes do banho estão em boas condições para receber o perfil superior; e a altura total permite a instalação com vedação completa. Se algum desses pontos falhar, a gente conversa sobre a alternativa — às vezes um box alto, sem encostar no teto, já resolve sem criar problema de umidade."}</p>

            <p><strong>{"Seu banheiro tem janela dentro do box?"}</strong>{" Chame no WhatsApp (11) 99023-8648, mande uma foto do banheiro que eu retorno com a orientação e o orçamento sem compromisso. Atendemos toda a capital e a Grande São Paulo, com instalação própria."}</p>

            <h2 className={h2Cls}>{"Perguntas frequentes"}</h2>

            <p><strong>{"Box até o teto pode ser instalado sem janela?"}</strong>{" Não recomendo. Sem janela dentro do box, o vapor fica preso, condensa e gera mofo no rejunte e no silicone. Sem janela, o box de altura padrão é a escolha certa."}</p>

            <p><strong>{"O box até o teto deixa o banho mais quente?"}</strong>{" Sim. Como o vapor não se dissipa pelo banheiro, a área do chuveiro mantém a temperatura e o banho fica mais confortável, principalmente no inverno."}</p>

            <p><strong>{"Box até o teto é sempre sob medida?"}</strong>{" Sim, é uma das ocasiões em que o box é feito sob medida, porque a altura e o fechamento são definidos pelo seu vão e pelo seu teto."}</p>

            <p><strong>{"Vocês parcelam?"}</strong>{" Sim, em até 12x no cartão. E para pagamento à vista temos desconto especial sobre o total parcelado, negociado caso a caso."}</p>

            <p><strong>{"Atendem quais regiões?"}</strong>{" Toda a capital de São Paulo e a Grande SP, com instalação própria."}</p>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Orçamento sem compromisso
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">Fale agora com a Full Vidros</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Mande uma foto do banheiro e receba a orientação e o orçamento,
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
