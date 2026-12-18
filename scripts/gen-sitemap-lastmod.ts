// Gera src/lib/sitemap-lastmod.json: data real (git) da última alteração
// de cada arquivo de rota/dados usado pelo sitemap. Rode: bun scripts/gen-sitemap-lastmod.ts
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";

const files = [
  ...readdirSync("src/routes").map((f) => `src/routes/${f}`),
  "src/lib/bairros.ts",
  "src/lib/catalog.ts",
];
const out: Record<string, string> = {};
for (const f of files) {
  const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", f]).toString().trim();
  if (date) out[f.replace(/^src\//, "")] = date;
}
writeFileSync("src/lib/sitemap-lastmod.json", JSON.stringify(out, null, 2) + "\n");
console.log(`lastmod: ${Object.keys(out).length} arquivos`);
