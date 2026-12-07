// Gera src/lib/sitemap-lastmod.json: data real (git) da última alteração
// de cada arquivo de rota/dados usado pelo sitemap. Rode: bun scripts/gen-sitemap-lastmod.ts
import { execSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";

const files = [
  ...readdirSync("src/routes").map((f) => `src/routes/${f}`),
  "src/lib/bairros.ts",
  "src/lib/catalog.ts",
];
const today = new Date().toISOString().slice(0, 10);
const out: Record<string, string> = {};
for (const f of files) {
  const dirty = execSync(`git status --porcelain -- "${f}"`).toString().trim();
  const date = dirty ? today : execSync(`git log -1 --format=%cs -- "${f}"`).toString().trim();
  out[f.replace(/^src\//, "")] = date || today;
}
writeFileSync("src/lib/sitemap-lastmod.json", JSON.stringify(out, null, 2) + "\n");
console.log(`lastmod: ${Object.keys(out).length} arquivos`);
