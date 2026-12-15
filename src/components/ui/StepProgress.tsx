type StepProgressProps = { current: number; total: number; label?: string; labels?: readonly string[] };
export function StepProgress({ current, total, label = "Paso", labels }: StepProgressProps) {
  if (total < 1) return null;
  const active = Math.max(1, Math.min(current, total));
  return <div className="my-4" role="group" aria-label={label+" "+active+" de "+total}>
    <ol className="flex gap-1.5" aria-label="Etapas">
      {Array.from({length:total}, (_,i) => <li key={i} aria-current={i+1===active?"step":undefined} className="min-w-0 flex-1 text-center">
        <div className={"h-2 rounded-full "+(i+1<=active?"bg-amber-800":"bg-stone-200")}/>
        <span className={"mt-2 block break-words text-xs "+(i+1===active?"font-semibold text-amber-900":"text-stone-500")}>{labels?.[i] ?? (total<=5?label+" "+(i+1):i+1)}</span>
      </li>)}
    </ol>
  </div>;
}
