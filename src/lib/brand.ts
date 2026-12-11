// Fase 1 da troca de marca: a nova marca aparece SOMENTE nas páginas listadas
// abaixo. As demais (~500) continuam com a marca antiga até a Fase 2.
// Não renomeia rotas nem arquivos: o caminho é exatamente o URL atual da página.
import { SITE } from "./site";

export const NEW_BRAND_NAME = "Full Vidros";

const PHASE1_PATHS = [
  "/",
  "/box-de-vidro-zona-norte",
  "/box-de-banheiro/tradicional",
  "/espelhos",
  "/espelhos-led",
];

// "/espelhos/" e "/espelhos/" + barras extras contam como "/espelhos";
// "/espelhos/banheiro" e outras páginas filhas NÃO contam.
export function showNewBrand(_pathname: string): boolean {
  // Fase 2: logo, rodapé e Instagram da nova marca valem em todas as páginas.
  return true;
}

export function isPhase1Page(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "");
  return PHASE1_PATHS.includes(path === "" ? "/" : path);
}

// Nome da empresa a mostrar no cabeçalho e no rodapé da página atual.
export function brandNameFor(pathname: string): string {
  return showNewBrand(pathname) ? NEW_BRAND_NAME : SITE.name;
}

// Aviso de mudança de marca exibido na seção Sobre da home.
export const BRAND_CHANGE_TEXT =
  "Agora somos Full Vidros — a mesma equipe, o mesmo atendimento e o mesmo WhatsApp de sempre.";

// Conta oficial da nova marca: mostrada no rodapé somente nas páginas da Fase 1.
export const NEW_BRAND_INSTAGRAM = {
  handle: "@full.vidros",
  url: "https://instagram.com/full.vidros",
};
