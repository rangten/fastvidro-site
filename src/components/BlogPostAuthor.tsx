import { Link } from "@tanstack/react-router";

export function BlogPostAuthor() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-14 lg:px-0">
      <aside
        aria-label="Autor e revisor"
        className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Autor e revisor
        </p>
        <p className="mt-3 text-xl font-black text-foreground">Rangel Furlaneto</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Fundador da Full Vidros. Com minha experiência no setor vidreiro desde
          1991, compartilho dicas valiosas e informações práticas sobre box de
          banheiro, espelhos e vidros sob medida, sempre com o compromisso de
          oferecer conteúdos relevantes e de qualidade para quem está reformando
          ou construindo.
        </p>
        <Link
          to="/blog"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-foreground transition hover:text-primary"
        >
          Ver todos os posts do blog <span aria-hidden="true">→</span>
        </Link>
      </aside>
    </div>
  );
}
