import { ToolPage } from "../../components/ui/ToolPage";
import { StepProgress } from "../../components/ui/StepProgress";
import { useState } from "react";
import { Link } from "react-router";
import { scenes, sessionSections } from "./content";

export function PartidaPage() {
  const [index, setIndex] = useState(0);
  const [perspective, setPerspective] = useState<"player" | "dm">("player");
  const scene = scenes[index];
  return <ToolPage title="Cómo funciona una partida" description="Descubrí cómo los jugadores y el director de juego (DM) construyen una historia juntos. Observá una misma partida desde ambos lados de la mesa." sections={[{id:"simulation-title",title:"Una misma partida, dos perspectivas"},{id:"momentos",title:"Los momentos de una partida"}]}>
    <section aria-labelledby="simulation-title" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <h2 id="simulation-title" className="text-2xl font-semibold">Una misma partida, dos perspectivas</h2>
      <StepProgress current={index+1} total={scenes.length} label="Escena"/>
      <div aria-live="polite">
        <h3 className="mb-3 text-xl font-semibold">{scene.title}</h3>
        <div className="rounded-lg bg-surface-soft p-4"><p className="mb-2 text-xs font-semibold uppercase text-muted">Lo que sucede en la mesa</p><div className="space-y-3">{scene.dialogue.map((line,i)=><div key={i} className="rounded-lg bg-surface p-3"><p className="mb-1 text-xs font-semibold text-muted">{line.speaker}</p><p>{line.text}</p></div>)}</div></div>
      </div>
      <p className="mt-4 text-sm font-medium">¿Qué está pensando cada participante?</p>
      <div role="group" aria-label="Elegir perspectiva" className="my-4 grid grid-cols-2 gap-2">
        {(["player", "dm"] as const).map(role => <button key={role} type="button" aria-pressed={perspective === role} onClick={() => setPerspective(role)} className={`rounded-lg border px-3 py-3 font-medium ${perspective === role ? "border-brand bg-brand text-on-brand" : "border-border-strong text-ink-soft"}`}>{role === "player" ? "Jugador" : "Director de juego"}</button>)}
      </div>
      <div aria-live="polite" className="rounded-lg border border-border p-4"><p className="italic text-ink-soft">{scene[perspective]}</p></div>
      
      <p className="my-4 rounded-lg bg-brand-soft p-4 text-brand-ink">{scene.lesson}</p>
      {index===2 && <Link className="mb-4 inline-block text-sm text-brand underline" to="/herramientas/guia-de-dados#primera-tirada">Conocé cómo funcionan las tiradas</Link>}
      <div className="flex flex-wrap gap-2"><button type="button" disabled={index === 0} onClick={() => setIndex(i => i - 1)} className="rounded-lg border border-border-strong px-4 py-3 disabled:opacity-40">Anterior</button><button type="button" onClick={() => { if (index === scenes.length - 1) { setIndex(0); setPerspective("player"); } else setIndex(i => i + 1); }} className="flex-1 rounded-lg bg-brand px-4 py-3 font-medium text-on-brand">{index === scenes.length - 1 ? "Volver a empezar" : "Siguiente escena"}</button></div>
      {index === scenes.length - 1 && <p className="mt-5 border-t border-border pt-4 font-medium">El DM juega con vos, no contra vos. Lo importante es construir una historia juntos.</p>}
    </section>
    <section className="mt-8"><h2 id="momentos" className="mb-4 text-2xl font-semibold">Los momentos de una partida</h2><div className="grid gap-3">{sessionSections.map(section => <article key={section.title} className="rounded-xl border border-border bg-surface p-4"><h3 className="mb-2 font-semibold">{section.title}</h3><p className="text-ink-soft">{section.text}</p></article>)}</div></section>
    <p className="mt-6 text-sm text-muted">Contenido y ejemplos provisionales: se revisarán antes del lanzamiento.</p>
  </ToolPage>;
}
