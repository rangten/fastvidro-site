import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { waLink } from "@/lib/site";
import coverAsset from "@/assets/capa-artigo-vidro-8-10mm-16x10.png.asset.json";
import foto1Asset from "@/assets/artigo06-box-teto-ipiranga.png.asset.json";
import foto2Asset from "@/assets/artigo06-sacada-city-america.png.asset.json";
import foto3Asset from "@/assets/artigo06-porta-3-folhas.png.asset.json";
const cover = coverAsset.url;
const foto1 = foto1Asset.url;
const foto2 = foto2Asset.url;
const foto3 = foto3Asset.url;

const TITLE = "Vidro 8 mm ou 10 mm? Box, Porta e Sacada | Full Vidros";
const DESC =
  "Vidro 8 mm ou 10 mm para box de banheiro, porta, janela, vitrine e sacada em São Paulo: quando cada espessura é indicada e por que a visita define.";
const PAGE_URL = "https://www.fullvidros.com.br/blog/vidro-8mm-ou-10mm";
const H1 = "Vidro 8 mm ou 10 mm: Qual Espessura Usar em Cada Caso";

export const Route = createFileRoute("/blog_/vidro-8mm-ou-10mm")({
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
          datePublished: "2026-12-28",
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
    "Olá! Li o artigo sobre vidro de 8 mm ou 10 mm e gostaria de orientação e um orçamento.";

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
                alt="Vidro 8 mm ou 10 mm: qual espessura usar em cada caso — Full Vidros"
                className="block w-full h-auto"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 lg:px-0 py-14">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider mb-5">
            <span className="text-primary">Vidros Temperados</span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> 28 de Dezembro de 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
            {H1}
          </h1>

          <div className="prose-content mt-8 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            <p>{"\"Coloca vidro de 10 mm que é mais seguro.\" Escuto isso toda semana. Trabalho com vidros desde 1991 e vou ser direto: espessura maior não é automaticamente melhor. O que manda é o tamanho da peça, o vão e a ferragem que segura tudo. Na maioria dos casos, o 8 mm resolve — e resolve bem."}</p>

            <h2 className={h2Cls}>{"8 mm: o padrão que resolve quase tudo"}</h2>

            <p>{"Para "}<Link to="/box-de-banheiro" className={linkCls}>{"box de banheiro"}</Link>{", usamos vidro temperado de 8 mm em quase todos os modelos, inclusive no "}<Link to="/blog/box-ate-o-teto-quando-vale-a-pena" className={linkCls}>{"box até o teto"}</Link>{". É a espessura padrão do mercado, atende à norma ABNT NBR 14207, que regula box de banheiro com vidro de segurança, e equilibra resistência e peso: a folha desliza leve, a roldana trabalha folgada e o conjunto dura."}</p>

            <p>{"O mesmo vale para portas e janelas que não têm vão muito grande. Uma "}<Link to="/portas-de-vidro/versatik" className={linkCls}>{"porta de vidro"}</Link>{" de medida comum, uma janela de quarto ou de sala em tamanho padrão: 8 mm temperado atende com sobra. Pagar por 10 mm nesses casos é pagar por peso, não por segurança."}</p>

            <Foto src={foto1} width={1376} height={1856} alt="Box até o teto em vidro temperado 8 mm com janela dentro do box, instalado no Ipiranga, São Paulo" caption="Box até o teto em vidro temperado 8 mm, com Secure Box e puxador H — instalação Full Vidros no Ipiranga." />

            <h2 className={h2Cls}>{"10 mm: quando o vão pede mais rigidez"}</h2>

            <p>{"O 10 mm entra quando a peça é grande. Alguns boxes muito grandes, com folha larga ou pé-direito alto, pedem os 2 mm a mais: o vidro fica mais rígido, não \"balança\" nem curva no manuseio, e isso transmite firmeza para quem usa todo dia."}</p>

            <p>{"É a espessura que usamos também em portas e vitrines com vão e altura grandes e no "}<Link to="/blog/envidracamento-de-sacada-sao-paulo" className={linkCls}>{"envidraçamento de sacada"}</Link>{", onde a folha é alta, sofre pressão do vento e precisa de rigidez para abrir e fechar sem curvar. Peça grande com vidro fino demais trabalha forçada; peça grande com a espessura certa trabalha tranquila por anos."}</p>

            <Foto src={foto2} width={576} height={1024} alt="Envidraçamento de sacada em vidro temperado 10 mm no City América, São Paulo" caption="Envidraçamento de sacada em vidro 10 mm — instalação Full Vidros no City América." />

            <h2 className={h2Cls}>{"Ferragem e perfil acompanham a espessura"}</h2>

            <p>{"Detalhe que muita gente ignora: não é só trocar o vidro. Cada espessura exige ferragens e perfis de alumínio próprios. Vidro de 10 mm é bem mais pesado que o de 8 mm — se a roldana, a dobradiça e o perfil não forem dimensionados para esse peso, o conjunto cede, trava e desgasta antes da hora."}</p>

            <p>{"Por isso, quando alguém pede \"só troca para 10 mm\" num orçamento pronto, a resposta honesta é: o kit inteiro muda junto. Espessura, ferragem e perfil são um conjunto, não peças soltas."}</p>

            <Foto src={foto3} width={750} height={1001} alt="Porta de vidro jateado 3 folhas separando cozinha e lavanderia em São Paulo" caption="Porta de vidro 3 folhas: espessura, ferragem e perfil definidos pelo tamanho do vão — instalação Full Vidros." />

            <h2 className={h2Cls}>{"Quem define é a visita, não a tabela"}</h2>

            <p>{"Não existe tabela que substitua olhar o vão. A indicação da melhor espessura a gente faz na visita no local: medimos o vão, vemos a altura, o tipo de abertura, onde a peça vai fixar e como ela vai ser usada. Aí sim dizemos: aqui 8 mm resolve, aqui vale o 10 mm."}</p>

            <p>{"Se você está em dúvida entre 8 mm e 10 mm para o seu box, porta, janela, vitrine ou sacada, chama no WhatsApp (11) 99023-8648, manda foto e medida aproximada do vão que eu já te adianto a indicação. Instalação própria, atendimento em toda a capital e Grande SP."}</p>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Orçamento sem compromisso
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">Fale agora com a Full Vidros</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Mande uma foto e a medida aproximada do vão para receber orientação e um orçamento.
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
