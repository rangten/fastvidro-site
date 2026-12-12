# Architecture Rules

- Reuse `BoxModelShowcasePage` for bespoke box-model pages so their product layout, local-service content, gallery, and WhatsApp actions remain consistent.
- Use typed TanStack Links for internal carousel destinations and anchors only for external destinations, keeping product navigation separate from WhatsApp actions.
- Keep the existing door model URL when renaming its display name, and supply optional photo galleries through PortaSeoPage to preserve shared page layouts.
- Maintain the dedicated LED mirror experience at the existing /espelhos-led URL and expose it through the Espelhos menu with hover, keyboard focus, and mobile access to preserve public navigation.- Keep sitemap lastmod dates in `src/lib/sitemap-lastmod.json`, regenerated with `bun scripts/gen-sitemap-lastmod.ts` after route changes, because git history is not available at runtime.
- Bairros that should only have a /servicos page go in `SERVICOS_EXTRA` (bairros.ts) so they don't spawn category bairro pages.
- Apply the official default social image to non-blog leaf route heads in router setup, preserving blog article covers and never adding image metadata on the root; parent images can override article previews.
- Generate every leaf canonical and og:url in router setup from the resolved pathname and public site origin, so static and neighborhood routes share one absolute URL policy.
- Keep the requested article's social image and JSON-LD image on the same verified published cover URL; development asset URLs are not accessible to social crawlers.
