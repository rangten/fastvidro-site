import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock3, MapPin, MessageCircle, Ruler, ShieldCheck, Wrench } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqJsonLd } from "@/components/ZonaBoxPage";
import { bairroFromSlug, toSlug } from "@/lib/bairros";
import { waLink } from "@/lib/site";
import hero from "@/assets/box-banheiro-hero-real.webp";
import secureBox from "@/assets/artigo01-box-secure-box.webp";
import espelhoLed from "@/assets/artigo03-espelho-led-2.jpg";
import portaVidro from "@/assets/artigo01-porta-3-folhas.webp";
import sacada from "@/assets/artigo02-sacada-city-america-3.webp";

const PAGE_URL = "https://www.fullvidros.com.br/vidracaria-zona-sul";
const TITLE = "Vidraçaria na Zona Sul de SP | Full Vidros";
const DESCRIPTION =
  "Vidraçaria na Zona Sul de SP: box, espelhos, portas de vidro e sacadas em Moema, Vila Mariana, Santo Amaro e região. Instalação própria. Peça orçamento.";

const BAIRROS = [
  "Moema",
  "Vila Mariana",
  "Saúde",
  "Santo Amaro",
  "Campo Belo",
  "Brooklin",
  "Morumbi",
  "Vila Olímpia",
  "Jabaquara",
  "Ipiranga",
];

const FAQ = [
  {
    q: "Quais bairros da Zona Sul a Full Vidros atende?",
    a: "Atendemos Moema, Vila Mariana, Saúde, Santo Amaro, Campo Belo, Brooklin, Morumbi, Vila Olímpia, Jabaquara e Ipiranga.",
  },
  {
    q: "Qual é o prazo para a instalação?",
    a: "O prazo oficial é a partir de 10 dias úteis, confirmado conforme o projeto aprovado.",
  },
  {
    q: "A medição é gratuita?",
    a: "A medição é gratuita somente após a aprovação do orçamento.",
  },
  {
    q: "O box pode ter película de segurança?",
    a: "Sim. O Secure Box usa película anti-estilhaço para ajudar a manter os fragmentos unidos caso o vidro quebre.",
  },
  {
    q: "Vocês fazem espelhos com LED sob medida?",
    a: "Sim. Fazemos espelhos sob medida e com LED, com protetor de bordas Tek Bond Saint-Gobain aplicado no fundo.",
  },
];

const SERVICES = [
  {
    title: "Box de banheiro e Secure Box",
    text: "Box de vidro sob medida para banheiros na Zona Sul, incluindo o Secure Box com película anti-estilhaço. A escolha do modelo considera o espaço, a abertura e o acabamento do ambiente.",
    image: secureBox,
    alt: "Box de banheiro com Secure Box para a Zona Sul de São Paulo",
    width: 960,
    height: 1280,
    links: [
      { to: "/box-de-banheiro/secure-box", label: "Conheça o Secure Box" },
      { to: "/box-de-banheiro", label: "Ver modelos de box" },
    ],
  },
  {
    title: "Espelhos sob medida e com LED",
    text: "Espelhos sob medida para banheiros, quartos e outros ambientes na Zona Sul, com e sem LED. Usamos protetor de bordas Tek Bond Saint-Gobain aplicado no fundo.",
    image: espelhoLed,
    alt: "Espelho com LED sob medida para a Zona Sul de São Paulo",
    width: 823,
    height: 1280,
    links: [
      { to: "/espelhos", label: "Ver espelhos sob medida" },
      { to: "/espelhos-led", label: "Conheça os espelhos com LED" },
    ],
  },
  {
    title: "Portas de vidro",
    text: "Portas de vidro para cozinhas, salas e divisões de ambientes na Zona Sul, com modelos de correr, de abrir e outras opções conforme o vão.",
    image: portaVidro,
    alt: "Porta de vidro instalada para a Zona Sul de São Paulo",
    width: 1376,
    height: 1856,
    links: [{ to: "/portas-de-vidro", label: "Ver portas de vidro" }],
  },
  {
    title: "Envidraçamento de sacada",
    text: "Fechamento de sacada com vidro para aproveitar melhor o ambiente na Zona Sul. O projeto é avaliado conforme o espaço e as regras do condomínio.",
    image: sacada,
    alt: "Envidraçamento de sacada para a Zona Sul de São Paulo",
    width: 576,
    height: 1024,
    links: [{ to: "/projetos/fechamento-sacada", label: "Ver envidraçamento de sacada" }],
  },
] as const;

const WA_MESSAGE =
  "Olá! Vim pela página de vidraçaria na Zona Sul e gostaria de um orçamento com a Full Vidros.";

function VidracariaZonaSulPage() {
  return (
    <SiteLayout>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Zona Sul — São Paulo
            </span>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              VIDRAÇARIA NA ZONA SUL DE SÃO PAULO
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-foreground/80">
              Box de banheiro sob medida, espelhos, portas de vidro e envidraçamento de
              sacada com instalação própria em Moema, Vila Mariana, Santo Amaro e região.
            </p>
            <a
              href={waLink(WA_MESSAGE)}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition hover:shadow-yellow"
            >
              <MessageCircle className="h-4 w-4" /> Solicitar orçamento na Zona Sul
            </a>
          </div>
          <img
            src={hero}
            alt="Box de vidro sob medida para a Zona Sul de São Paulo"
            width={810}
            height={1012}
            fetchPriority="high"
            decoding="async"
            className="h-[360px] w-full rounded-xl bg-ink object-contain sm:h-[460px] lg:h-[540px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-2xl font-black lg:text-3xl">Atendimento completo em vidros</h2>
            <p className="mt-5 text-base leading-relaxed text-foreground/85">
              A Full Vidros atende a Zona Sul, toda a capital e a Grande SP com projetos sob
              medida e instalação própria. O responsável pela empresa atua no ramo de vidros
              desde 1991. O prazo oficial é
              a partir de 10 dias úteis, e a medição é gratuita somente após a aprovação do
              orçamento.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground/85">
              Para box de banheiro, conheça também a página de{" "}
              <Link
                to="/box-de-vidro-zona-sul"
                className="font-semibold text-primary underline underline-offset-4"
              >
                box de vidro na Zona Sul
              </Link>
              .
            </p>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              <MapPin className="h-3 w-3" /> Bairros atendidos
            </span>
            <ul className="mt-4 flex flex-wrap gap-2">
              {BAIRROS.map((bairro) => {
                const slug = toSlug(bairro);
                const hasPage = !!bairroFromSlug(slug);
                const className =
                  "inline-block rounded-full border border-primary/40 bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80";
                return (
                  <li key={bairro}>
                    {hasPage ? (
                      <Link
                        to="/servicos/$bairro"
                        params={{ bairro: slug }}
                        className={`${className} transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground`}
                      >
                        {bairro}
                      </Link>
                    ) : (
                      <span className={className}>{bairro}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
          <h2 className="text-2xl font-black lg:text-3xl">Serviços de vidraçaria na Zona Sul</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="flex h-72 items-center justify-center bg-ink/5 p-3 sm:h-80">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={service.width}
                    height={service.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-lg object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                    {service.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="text-sm font-semibold text-primary underline underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <h2 className="text-2xl font-black lg:text-3xl">Como funciona o atendimento</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <Wrench className="h-6 w-6 text-primary" />
            <h3 className="mt-3 text-lg font-bold">Instalação própria</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A instalação é feita por equipe própria, com atendimento na Zona Sul, em toda a capital e na Grande SP.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <Clock3 className="h-6 w-6 text-primary" />
            <h3 className="mt-3 text-lg font-bold">Prazo oficial</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              O prazo é a partir de 10 dias úteis, confirmado conforme o projeto aprovado.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <Ruler className="h-6 w-6 text-primary" />
            <h3 className="mt-3 text-lg font-bold">Medição após aprovação</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A medição é gratuita somente depois que o orçamento é aprovado.
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-foreground/85">
            O responsável pela Full Vidros tem experiência no ramo de vidros desde 1991. Essa
            experiência é pessoal e não representa o tempo de existência da empresa.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 py-14 lg:px-8">
          <h2 className="text-2xl font-black lg:text-3xl">Perguntas frequentes</h2>
          <Accordion type="single" collapsible className="mt-6">
            {FAQ.map((item, index) => (
              <AccordionItem key={item.q} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-black lg:text-3xl">Orçamento para a Zona Sul</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-foreground/75">
              Fale com a Full Vidros pelo WhatsApp. A medição é gratuita após a aprovação do
              orçamento.
            </p>
          </div>
          <a
            href={waLink(WA_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition hover:shadow-yellow"
          >
            <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}

export const Route = createFileRoute("/vidracaria-zona-sul")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQ)) }],
  }),
  component: VidracariaZonaSulPage,
});
