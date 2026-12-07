// Marca em texto usada enquanto não existe arquivo de logo novo.
// Ocupa o mesmo lugar, tamanho e estilo do logo atual: nome em duas linhas,
// amarelo sobre branco, itálico, com as linhas de velocidade nas laterais.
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
      <span className="mt-1 flex items-center gap-2">
        <span aria-hidden="true" className="h-[3px] w-5 shrink-0 bg-primary sm:w-7" />
        <span className="display text-[1.25rem] leading-[0.82] font-black tracking-[0.18em] text-ink-foreground sm:text-[1.5rem] lg:text-[1.85rem]">
          VIDROS
        </span>
        <span aria-hidden="true" className="h-[3px] w-5 shrink-0 bg-primary sm:w-7" />
      </span>
    </span>
  );
}
