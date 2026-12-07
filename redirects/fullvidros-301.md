# Redirecionamento 301 — fastvidro.com.br → fullvidros.com.br

**Status: PREPARADO, NÃO ATIVADO.** Nenhuma linha deste arquivo está em vigor no site.
O domínio `fullvidros.com.br` está registrado em 06/12/2026 no Registro.br, mas ainda
com o DNS padrão do Registro.br, sem conteúdo. O site continua servido em
`fastvidro.com.br`. Nada abaixo deve ser aplicado antes da confirmação por escrito do
responsável.

## 1. Regra pronta (Vercel / Nitro preset `vercel`)

A hospedagem atual gera um bundle Vercel (ver `vite.config.ts`, `nitro.preset: "vercel"`).
Para ativar, colar o bloco `redirects` dentro de `vercel.json` — o arquivo hoje não tem
esse bloco, então nada acontece hoje:

```json
{
  "redirects": [
    {
      "source": "/(.*)",
      "has": [{ "type": "host", "value": "fastvidro.com.br" }],
      "destination": "https://fullvidros.com.br/$1",
      "permanent": true
    },
    {
      "source": "/(.*)",
      "has": [{ "type": "host", "value": "www.fastvidro.com.br" }],
      "destination": "https://fullvidros.com.br/$1",
      "permanent": true
    }
  ]
}
```

- `permanent: true` = 301.
- `has` por host garante que só quem chega pelo domínio velho seja movido; o domínio novo
  serve normal, sem loop.
- `$1` preserva o caminho exato: `/box-de-banheiro/tradicional` →
  `https://fullvidros.com.br/box-de-banheiro/tradicional`.
- Nenhum slug muda: a regra só troca o domínio.

## 2. O que falta para ativar

1. Apontar o DNS de `fullvidros.com.br` no Registro.br para a hospedagem que serve o site
   (hoje ele não aponta para lugar nenhum com conteúdo).
2. Cadastrar `fullvidros.com.br` e `www.fullvidros.com.br` como domínios do projeto na
   hospedagem e aguardar o certificado HTTPS ser emitido.
3. Confirmar que `https://fullvidros.com.br/` abre a home com status 200.
4. Só então colar o bloco `redirects` acima em `vercel.json` e publicar.
5. Depois de publicar, conferir com `curl -I https://fastvidro.com.br/box-de-banheiro/tradicional`
   que a resposta é `301` e `location: https://fullvidros.com.br/box-de-banheiro/tradicional`.

## 3. Ajustes que acompanham a ativação (Fase 2)

- Trocar o domínio em `canonical`, `og:url` e no `sitemap.xml` para `fullvidros.com.br`.
- Atualizar `url`, `@id`, `logo`/`image` e `sameAs` no JSON-LD das páginas.
- Reenviar o sitemap no Google Search Console com o domínio novo.

Nada disso foi feito nesta etapa.
