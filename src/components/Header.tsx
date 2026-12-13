import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import fullVidrosLogo from "@/assets/full-vidros-logo.webp";
import secureBoxLogo from "@/assets/secure-box-logo.webp";
import { waLink } from "@/lib/site";

type NavItem = {
  to: string;
  label: string;
  image?: { src: string; alt: string };
};

const nav: NavItem[] = [
  { to: "/box-de-banheiro", label: "Box de Banheiro" },
  { to: "/portas-de-vidro", label: "Portas de Vidro" },
  { to: "/box-de-banheiro/secure-box", label: "Secure Box", image: { src: secureBoxLogo, alt: "Secure Box" } },
  { to: "/espelhos", label: "Espelhos" },
  { to: "/espelhos-led", label: "Espelhos LED" },
  { to: "/projetos", label: "Projetos" },
  { to: "/blog", label: "Blog" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-primary/30 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 lg:px-5 xl:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2 py-1 pr-2" onClick={() => setOpen(false)}>
          <img
            width={750}
            height={250}
            src={fullVidrosLogo}
            alt="Full Vidros"
            className="h-14 w-auto object-contain sm:h-20 lg:h-16 xl:h-20 2xl:h-24"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </Link>

        <nav aria-label="Menu principal" className="hidden lg:flex items-center gap-2 xl:gap-4">
          {nav.map((n) => (
            <Link
              key={`${n.to}-${n.label}`}
              to={n.to}
              className="flex items-center whitespace-nowrap py-3 text-[10px] font-semibold uppercase tracking-normal text-ink-foreground/80 transition hover:text-primary xl:text-xs xl:tracking-wide 2xl:text-sm"
              activeProps={{ className: "text-primary" }}
            >
              {n.image ? (
                <img
                  width={1200}
                  height={492}
                  src={n.image.src}
                  alt={n.image.alt}
                  className="h-12 w-auto rounded-lg bg-black object-contain px-2 py-1 shadow-md ring-1 ring-primary/30 xl:h-14 2xl:h-16"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                n.label
              )}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="https://wa.me/5511990238648"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary py-1 pl-2 pr-2.5 text-primary-foreground transition hover:shadow-yellow md:gap-2 md:px-3 md:py-2"
          >
            <MessageCircle className="h-4 w-4 shrink-0 md:h-6 md:w-6" />
            <span className="whitespace-nowrap text-[11px] font-black md:hidden">
              (11) 99023-8648
            </span>
            <span className="hidden flex-col text-left leading-tight md:flex">
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                WhatsApp e Orçamento
              </span>
              <span className="whitespace-nowrap text-sm font-black">(11) 99023-8648</span>
            </span>
          </a>
          <button
            className="p-2 text-ink-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-primary/20 bg-ink lg:hidden">
          <nav aria-label="Menu principal para celular" className="flex flex-col px-4 py-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="mb-3 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold uppercase text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" /> (11) 99023-8648
            </a>
            {nav.map((n) => (
              <Link
                key={`${n.to}-${n.label}`}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-white/5 py-3 text-sm font-semibold uppercase tracking-wide text-ink-foreground/90 last:border-0"
              >
                {n.image && (
                  <img
                    width={1200}
                    height={492}
                    src={n.image.src}
                    alt={n.image.alt}
                    className="h-14 w-auto rounded-lg bg-black object-contain px-2.5 py-1 shadow-md ring-1 ring-primary/30"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <span>{n.label}</span>
              </Link>
            ))}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold uppercase text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" /> Pedir orçamento
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
