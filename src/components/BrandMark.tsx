// Marca em texto usada no rodapé das páginas da Fase 1.
// Nome em duas linhas, sem linhas decorativas ou elementos de velocidade.
import { NEW_BRAND_NAME } from "@/lib/brand";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={NEW_BRAND_NAME}
      className={`flex flex-col justify-center italic ${className}`}
    >
      <span className="display text-[2.1rem] leading-[0.82] font-black text-primary sm:text-[2.6rem] lg:text-[3.2rem]">
        FULL
      </span>
      <span className="display mt-1 text-[1.25rem] leading-[0.82] font-black tracking-[0.18em] text-ink-foreground sm:text-[1.5rem] lg:text-[1.85rem]">
        VIDROS
      </span>
    </span>
  );
}
