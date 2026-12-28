import { StepProgress } from "./StepProgress";
import { useEffect, useRef, useState } from "react";

export type AdventureChoice = { label: string; next: string; consequence: string };
export type AdventureScene = { title: string; text: string; choices?: AdventureChoice[]; ending?: string };
export type Adventure = { title: string; intro: string; start: string; totalSteps?: number; scenes: Record<string, AdventureScene> };

export function BranchingAdventure({ adventure }: { adventure: Adventure }) {
  const [history, setHistory] = useState<AdventureChoice[]>([]);
  const sceneTitle = useRef<HTMLHeadingElement>(null);
  const previousHistory = useRef(history);
  useEffect(() => {
    if (previousHistory.current !== history) sceneTitle.current?.focus();
    previousHistory.current = history;
  }, [history]);
  const scene = adventure.scenes[history.at(-1)?.next ?? adventure.start];
  return <section aria-labelledby="adventure-title" className="mt-10 rounded-xl border border-border bg-surface p-5 sm:p-6">
    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand">Miniaventura interactiva</p>
    <h2 id="adventure-title" className="mb-3 text-2xl font-semibold">{adventure.title}</h2>
    <p className="mb-5 text-muted">{adventure.intro}</p>
    <div aria-live="polite" className="space-y-3">
      {adventure.totalSteps ? <StepProgress current={history.length+1} total={adventure.totalSteps} label="Acto"/> : <p className="text-sm font-medium text-muted">{scene.ending ? "Final de la aventura" : `Decisión ${history.length + 1}`}</p>}
      {history.length > 0 && <p className="rounded-lg bg-surface-soft p-3 text-sm"><strong>Consecuencia:</strong> {history.at(-1)?.consequence}</p>}
      <h3 ref={sceneTitle} tabIndex={-1} className="text-xl font-semibold">{scene.title}</h3>
      <p className="leading-relaxed text-ink-soft">{scene.text}</p>
      {scene.ending && <div className="rounded-lg bg-brand-soft p-4 text-brand-ink space-y-2"><p>{scene.ending}</p><p>En una partida real, el director de juego responde a tus ideas y construye la historia junto a vos.</p></div>}
    </div>
    {scene.choices && <div className="mt-5 grid gap-2">{scene.choices.map(choice => <button key={choice.label} type="button" onClick={() => setHistory(current => [...current, choice])} className="rounded-lg border border-border-strong p-3 text-left font-medium hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-brand">{choice.label}</button>)}</div>}
    {history.length > 0 && <details className="mt-5 rounded-lg border border-border p-3" open={Boolean(scene.ending)}><summary className="cursor-pointer font-medium">Tus decisiones y sus consecuencias</summary><ol className="mt-3 list-decimal space-y-3 pl-5">{history.map((choice, i) => <li key={i}><p className="font-medium">{choice.label}</p><p className="text-sm text-muted">{choice.consequence}</p></li>)}</ol></details>}
    {history.length > 0 && <button type="button" onClick={() => setHistory([])} className="mt-5 rounded-lg border border-brand px-4 py-2 font-medium text-brand">{scene.ending ? "Explorar otro camino" : "Reiniciar aventura"}</button>}
  </section>;
}
