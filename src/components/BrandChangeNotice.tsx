import { Megaphone } from "lucide-react";

export const BRAND_CHANGE_TEXT =
  "Agora somos Full Vidros — a mesma equipe, o mesmo atendimento e o mesmo WhatsApp de sempre.";

export function BrandChangeNotice() {
  return (
    <div className="bg-primary text-primary-foreground">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-semibold leading-snug sm:text-sm">
        <Megaphone className="h-4 w-4 shrink-0" aria-hidden />
        <span>{BRAND_CHANGE_TEXT}</span>
      </p>
    </div>
  );
}
