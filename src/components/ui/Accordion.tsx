import type { ReactNode } from "react";

export function Accordion({ title, children, initiallyOpen = false, id, compact = false }: {
  title: string;
  children: ReactNode;
  initiallyOpen?: boolean;
  id?: string;
  compact?: boolean;
}) {
  return <details id={id} open={initiallyOpen} className={"group scroll-mt-4 border border-stone-200 " + (compact ? "rounded-lg bg-stone-50" : "rounded-xl bg-white")}>
    <summary className={"flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg font-semibold focus-visible:outline-2 focus-visible:outline-amber-700 [&::-webkit-details-marker]:hidden " + (compact ? "p-3" : "p-4")}>
      {title}
      <span aria-hidden="true" className="shrink-0"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
    </summary>
    <div className={compact ? "px-3 pb-3 text-stone-700" : "px-4 pb-4 text-stone-700"}>{children}</div>
  </details>;
}
