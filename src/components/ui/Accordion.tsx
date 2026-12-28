import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function Accordion({ title, children, initiallyOpen = false, id, compact = false }: {
  title: string;
  children: ReactNode;
  initiallyOpen?: boolean;
  id?: string;
  compact?: boolean;
}) {
  return <details id={id} open={initiallyOpen} className={"group scroll-mt-4 border border-border " + (compact ? "rounded-lg bg-surface-soft" : "rounded-xl bg-surface")}>
    <summary className={"flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg font-semibold focus-visible:outline-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden " + (compact ? "p-3" : "p-4")}>
      {title}
      <ChevronDown aria-hidden="true" size={18} className="shrink-0 text-muted group-open:rotate-180"/>
    </summary>
    <div className={compact ? "px-3 pb-3 text-ink-soft" : "px-4 pb-4 text-ink-soft"}>{children}</div>
  </details>;
}
