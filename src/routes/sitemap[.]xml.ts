import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { allBairroSlugs, allServicosSlugs } from "@/lib/bairros";
import LASTMOD from "@/lib/sitemap-lastmod.json";

// Data real da última alteração: a mais recente entre os arquivos que geram a página.
const lastmodOf = (...files: string[]) =>
  files.map((f) => (LASTMOD as Record<string, string>)[f]).filter(Boolean).sort().pop();

const routeFile = (path: string) =>
  path === "/" ? "routes/index.tsx" : `routes/${path.slice(1).replace(/\//g, ".")}.tsx`;

const BASE_URL = "https://www.fullvidros.com.br";

// ============================================================
// MODELOS POR CATEGORIA — slugs reais que possuem rota estática
// (correspondem aos arquivos box-de-banheiro.flex.tsx, etc.)
// ============================================================
const MODEL_SLUGS: Record<string, string[]> = {
  "box-de-banheiro": [
    "articulado",
    "3-folhas",
    "flex",
    "piso-teto",
    "tradicional",
    "transfer",
    "nobre",
    "elegance",
    "secure-box",
    "de-abrir",
  ],
  "portas-de-vidro": [
    "vision",
    "nobre",
    "certa",
    "flex",
    "abrir",
    "correr",
    "versatik",
  ],
  espelhos: ["organico", "banheiro", "painel", "lapidado", "bisote"],
  projetos: [
    "residencial",
    "comercial",
    "escritorios",
    "guarda-corpo",
    "fechamento-sacada",
    "coberturas",
  ],
};

// ============================================================
// POSTS DO BLOG — slugs reais (URL final: /blog/<slug>)
// ============================================================
const BLOG_POSTS = [
  "vidro-8mm-ou-10mm",
  "porta-de-vidro-para-cozinha",
  "box-ate-o-teto-quando-vale-a-pena",
  "alerta-seguranca-box-travando",
  "box-3-folhas-sistema-versatik",
  "box-abrir-vs-correr",
  "box-banheiro-casa-verde-imirim",
  "box-banheiro-jardim-sao-paulo",
  "box-banheiro-mandaqui",
  "box-banheiro-tucuruvi",
  "box-banheiro-vidro-santana",
  "box-banheiro-vila-guilherme",
  "box-banheiro-zona-norte",
  "box-nobre-ideia-glass",
  "box-flex-cor-aco-inox",
  "box-convencional-vs-ate-o-teto",
  "box-de-canto",
  "box-elegance-roldanas-aparentes",
  "box-tradicional-vs-flex",
  "como-limpar-box-banheiro",
  "como-medir-box-banheiro",
  "como-saber-qual-box-usar",
  "cor-box-incolor-fume-verde-bronze",
  "envidracamento-de-sacada-sao-paulo",
  "espelho-com-led-banheiro-pequeno",
  "espelhos-led-sob-medida",
  "faq-box-banheiro",
  "full-vidros-historia",
  "manutencao-box-banheiro",
  "quanto-custa-box-banheiro-sao-paulo",
  "secure-box-pelicula-protecao",
];

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly";
  priority?: string;
  sources?: string[];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const bairros = allBairroSlugs();

        const entries: SitemapEntry[] = [
          // ---- Páginas estáticas principais ----
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/box-de-banheiro", changefreq: "monthly", priority: "0.9" },
          { path: "/box-de-vidro-zona-norte", changefreq: "monthly", priority: "0.9" },
          { path: "/vidracaria-zona-norte", changefreq: "monthly", priority: "0.8" },
          { path: "/box-de-vidro-zona-sul", changefreq: "monthly", priority: "0.9" },
          { path: "/vidracaria-zona-sul", changefreq: "monthly", priority: "0.8" },
          { path: "/box-de-vidro-zona-oeste", changefreq: "monthly", priority: "0.9" },
          { path: "/vidracaria-zona-oeste", changefreq: "monthly", priority: "0.8" },
          { path: "/box-de-vidro-zona-leste", changefreq: "monthly", priority: "0.9" },
          { path: "/vidracaria-zona-leste", changefreq: "monthly", priority: "0.8" },
          { path: "/portas-de-vidro", changefreq: "monthly", priority: "0.9" },
          { path: "/espelhos", changefreq: "monthly", priority: "0.9" },
          { path: "/espelhos-led", changefreq: "monthly", priority: "0.9" },
          { path: "/projetos", changefreq: "monthly", priority: "0.8" },
          { path: "/blog", changefreq: "weekly", priority: "0.7" },
          { path: "/box-fume", changefreq: "monthly", priority: "0.8" },
          { path: "/box-incolor", changefreq: "monthly", priority: "0.8" },

          // ---- Páginas de modelo (URLs reais e finais) ----
          ...Object.entries(MODEL_SLUGS).flatMap(([cat, slugs]) =>
            slugs.map((slug) => ({
              path: `/${cat}/${slug}`,
              changefreq: "monthly" as const,
              priority: "0.8",
            })),
          ),

          // ---- Páginas de bairro por categoria (URLs reais e finais) ----
          ...allServicosSlugs().map((slug) => ({
            path: `/servicos/${slug}`,
            sources: ["routes/servicos.$bairro.tsx", "lib/bairros.ts"],
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...bairros.map((slug) => ({
            path: `/espelhos/${slug}`,
            sources: ["routes/espelhos.$modelo.tsx", "lib/bairros.ts"],
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...bairros.map((slug) => ({
            path: `/portas-de-vidro/${slug}`,
            sources: ["routes/portas-de-vidro.$modelo.tsx", "lib/bairros.ts"],
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...bairros.map((slug) => ({
            path: `/projetos/${slug}`,
            sources: ["routes/projetos.$modelo.tsx", "lib/bairros.ts"],
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...bairros.map((slug) => ({
            path: `/secure-box/${slug}`,
            sources: ["routes/secure-box.$bairro.tsx", "lib/bairros.ts"],
            changefreq: "monthly" as const,
            priority: "0.7",
          })),

          // ---- Posts do blog (URLs reais e finais) ----
          ...BLOG_POSTS.map((slug) => ({
            path: `/blog/${slug}`,
            changefreq: "weekly" as const,
            priority: "0.6",
          })),
        ];

        // Segurança: remove qualquer URL que ainda contenha variáveis
        // de rota ($bairro, $modelo, etc.) — só URLs reais e finais.
        // Também ficam de fora as URLs de redirecionamento (/box-fume/<bairro>, /box-incolor/<bairro>).
        const safe = entries.filter(
          (e) => !e.path.includes("$") && !/^\/box-(fume|incolor)\/./.test(e.path),
        );

        const urls = safe.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            (() => {
              const d = lastmodOf(...(e.sources ?? [e.path.startsWith("/blog/") ? `routes/blog_.${e.path.slice(6)}.tsx` : routeFile(e.path), routeFile(e.path).replace(".tsx", ".index.tsx")]));
              return d ? `    <lastmod>${d}</lastmod>` : null;
            })(),
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ].filter(Boolean).join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
