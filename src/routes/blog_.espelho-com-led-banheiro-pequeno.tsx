import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { waLink } from "@/lib/site";
import cover from "@/assets/capa-artigo-espelho-led-banheiro-pequeno-16x10.webp";
import fotoEspelho1 from "@/assets/artigo03-espelho-led-1.jpg";
import fotoEspelho2 from "@/assets/artigo03-espelho-led-2.jpg";
import fotoEspelho3 from "@/assets/artigo03-espelho-led-3-limpa.webp";

const TITLE = "Espelho com LED para Banheiro Pequeno | Full Vidros";
const DESC =
  "Espelho com LED sob medida para banheiro pequeno em São Paulo: tamanho certo para a bancada, altura de instalação, ponto de energia e como pedir orçamento.";
const PAGE_URL = "https://www.fullvidros.com.br/blog/espelho-com-led-banheiro-pequeno";
const H1 = "Espelho com LED para Banheiro Pequeno: Tamanhos e Onde Instalar";

export const Route = createFileRoute("/blog_/espelho-com-led-banheiro-pequeno")({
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
          datePublished: "2026-12-18",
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
const h3Cls = "text-xl sm:text-2xl font-black pt-4";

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
    "Olá! Li o artigo sobre espelho com LED para banheiro pequeno e quero um orçamento.";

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
                alt="Espelho com LED sob medida - Full Vidros"
                className="block w-full h-auto"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 lg:px-0 py-14">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider mb-5">
            <span className="text-primary">Espelhos LED</span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> 18 de Dezembro de 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.05] tracking-tight">
            {H1}
          </h1>

          <div className="prose-content mt-8 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            <p>{"Banheiro pequeno não precisa ser banheiro escuro. Um "}<Link to="/espelhos-led" className={linkCls}>{"espelho com LED"}</Link>{" sob medida resolve duas coisas de uma vez: ilumina o rosto sem sombra para barbear, maquiar e cuidar da pele, e ainda dá sensação de espaço maior, porque a luz indireta \"abre\" a parede. Neste artigo eu explico como escolher o tamanho, onde instalar e o que conferir antes de encomendar."}</p>

            <h2 className={h2Cls}>{"Qual tamanho escolher para banheiro pequeno"}</h2>

            <p>{"A regra prática é o espelho acompanhar a largura da bancada, sem passar dela. Em bancadas de 60 a 80 cm, um espelho da mesma largura já muda o banheiro; em bancadas maiores, dá para ir de ponta a ponta ou centralizar sobre a cuba. Na altura, o espelho deve começar um pouco acima da torneira e subir o máximo que a parede permitir sem encostar no teto — em banheiro pequeno, espelho mais alto rende mais que espelho mais largo, porque amplia sem ocupar circulação."}</p>

            <p>{"Como fazemos sob medida, o tamanho final sai da medição da sua parede: largura da bancada, posição da cuba e da torneira e altura livre. É diferente de espelho pronto de loja, que obriga você a adaptar o banheiro à medida dele."}</p>

            <Foto src={fotoEspelho1} width={750} height={1000} alt="Espelho com LED sob medida sobre bancada de banheiro no Parque São Domingos, São Paulo" caption="Espelho com LED acompanhando a largura da bancada — instalação Full Vidros no Parque São Domingos." />

            <h2 className={h2Cls}>{"Onde instalar: altura e ponto de energia"}</h2>

            <p>{"O centro do espelho deve ficar na altura dos olhos de quem usa o banheiro — nem tão alto que corte o queixo no reflexo, nem tão baixo que reflita só a bancada. Antes da instalação, confira também o ponto de energia: o LED precisa de alimentação elétrica atrás ou perto do espelho. Se o banheiro já tem ponto de luz sobre a bancada, geralmente aproveitamos; se não tem, eu oriento onde deixar o ponto antes de fabricar, para não aparecer fio nenhum depois de instalado."}</p>

            <p>{"Outro cuidado em banheiro pequeno é a distância para o "}<Link to="/box-de-banheiro" className={linkCls}>{"box de banheiro"}</Link>{": o espelho fica sobre a bancada, fora da área do chuveiro, e a instalação é feita com fixação firme na parede, sem folga."}</p>

            <Foto src={fotoEspelho2} width={823} height={1280} alt="Espelho vertical com LED em penteadeira de quarto em Santana, São Paulo" caption="O mesmo espelho com LED sob medida em penteadeira de quarto — instalação em Santana." />

            <h2 className={h2Cls}>{"Como o nosso espelho com LED é feito"}</h2>

            <p>{"Aqui o espelho não vem pronto de prateleira: cortamos o espelho na router CNC e o laser corta o adesivo para o jateado por onde a luz do LED sai. É esse jateado bem feito que faz a faixa de luz ficar uniforme, sem ponto quente nem sombra. Trabalho com vidros e espelhos desde 1991 e é esse acabamento que separa um espelho com LED que dura de um que amarela e falha em poucos meses."}</p>

            <h2 className={h2Cls}>{"O que forma o preço"}</h2>

            <p>{"Não trabalho com preço único de espelho com LED, porque a medida muda tudo: largura e altura, formato (retangular, redondo, orgânico), tipo de jateado e condições da parede e do ponto de energia entram no orçamento. Por isso o valor certo vem depois da medição ou das medidas que você me manda pelo WhatsApp, já com instalação e condições em até 12x no cartão — e para pagamento à vista temos desconto especial sobre o total parcelado, negociado caso a caso."}</p>

            <Foto src={fotoEspelho3} width={1063} height={1920} alt="Banheiro com box de canto de vidro e espelho com LED retroiluminado no City América, São Paulo" caption="Box de canto e espelho com LED no mesmo banheiro — instalação Full Vidros no City América." />

            <h2 className={h2Cls}>{"Vale a pena em banheiro pequeno?"}</h2>

            <p>{"Vale, e é justamente no banheiro pequeno que o efeito aparece mais: luz boa no rosto, parede parecendo maior e um acabamento que valoriza o ambiente inteiro sem obra. Combinado com um "}<Link to="/espelhos" className={linkCls}>{"espelho sob medida"}</Link>{" bem dimensionado e um box na medida certa, o banheiro pequeno para de parecer apertado."}</p>

            <p><strong>{"Quer saber quanto fica o seu?"}</strong>{" Chame no WhatsApp (11) 99023-8648, mande uma foto da bancada e as medidas aproximadas que eu retorno com a orientação e o orçamento sem compromisso. Atendemos toda a capital e a Grande São Paulo, com instalação própria."}</p>

            <h2 className={h2Cls}>{"Perguntas frequentes"}</h2>

            <h3 className={h3Cls}>{"Precisa de ponto de energia atrás do espelho?"}</h3>

            <p>{"Sim, o LED precisa de alimentação. Se já existe ponto sobre a bancada, aproveitamos; se não, oriento onde deixar antes da fabricação."}</p>

            <h3 className={h3Cls}>{"Qual tamanho serve para bancada de 60 cm?"}</h3>

            <p>{"Em geral, um espelho acompanhando a largura da bancada e o mais alto que a parede permitir. A medida final sai da medição da parede, da cuba e da torneira."}</p>

            <h3 className={h3Cls}>{"Vocês fazem formato redondo ou orgânico?"}</h3>

            <p>{"Sim, como cortamos sob medida, o formato acompanha o projeto do banheiro. Me mande a referência pelo WhatsApp que eu confirmo a viabilidade na sua medida."}</p>

            <h3 className={h3Cls}>{"Vocês parcelam?"}</h3>

            <p>{"Sim, em até 12x no cartão. E para pagamento à vista temos desconto especial sobre o total parcelado."}</p>

            <h3 className={h3Cls}>{"Atendem quais regiões?"}</h3>

            <p>{"Toda a capital de São Paulo e a Grande SP, com instalação própria."}</p>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Orçamento sem compromisso
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">Fale agora com a Full Vidros</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Mande uma foto da bancada e as medidas aproximadas e receba a orientação e o orçamento,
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
