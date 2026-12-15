import { useState } from "react";
import { abilities, abilityLabels, abilityModifier, proficiencyBonus, signed, skillBonus, skills, type Ability, type Skill, type Training } from "./rules";

const box = "space-y-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5";
const field = "w-full rounded-lg border border-stone-300 bg-white px-2 py-2 text-sm leading-6";
const baseButton = "min-h-11 rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 disabled:cursor-not-allowed disabled:opacity-50";
const button = baseButton + " bg-amber-800 text-white enabled:hover:bg-amber-900";
const secondary = baseButton + " border border-amber-800 bg-white text-amber-900 enabled:hover:bg-amber-100";
const levelOptions = Array.from({ length: 20 }, (_, index) => index + 1);
const scoreOptions = Array.from({ length: 30 }, (_, index) => index + 1);
const initialScores: Record<Ability, number> = {
  strength: 10, dexterity: 16, constitution: 12, intelligence: 12, wisdom: 10, charisma: 8,
};
const initialTraining: Partial<Record<Skill, Training>> = { stealth: 1 };

export function CharacterSimulator() {
  const [scores, setScores] = useState(initialScores);
  const [level, setLevel] = useState(1);
  const [training, setTraining] = useState(initialTraining);
  const proficiency = proficiencyBonus(level);

  function reset() {
    setScores(initialScores);
    setLevel(1);
    setTraining(initialTraining);
  }

  return (
    <div className={box}>
      <h3 className="text-lg font-bold">Explorá tu personaje</h3>
      <p className="text-sm">Probá cambiar Destreza y fijate qué pasa con Acrobacias, Juego de manos y Sigilo.</p>
      <div className="grid grid-cols-2 items-center gap-3">
        <div>
          <label htmlFor="character-level" className="block text-sm font-medium">Nivel</label>
          <select id="character-level" value={level} className={field} onChange={event => setLevel(Number(event.target.value))}>
            {levelOptions.map(option => <option key={option}>{option}</option>)}
          </select>
        </div>
        <p aria-live="polite" className="text-sm font-medium">Bonificador de competencia: <strong>{signed(proficiency)}</strong></p>
      </div>
      <fieldset>
        <legend className="mb-2 font-semibold">Características</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {abilities.map(([key, label]) => (
            <div key={key}>
              <label htmlFor={"score-" + key} className="block text-sm font-medium">{label}</label>
              <select id={"score-" + key} className={field} value={scores[key]} onChange={event => setScores({ ...scores, [key]: Number(event.target.value) })}>
                {scoreOptions.map(option => <option key={option}>{option}</option>)}
              </select>
              <p className="mt-1 text-xs text-stone-700">Modificador: {signed(abilityModifier(scores[key]))}</p>
            </div>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold">Habilidades</legend>
        <ul className="divide-y divide-stone-200 rounded-lg bg-white px-3">
          {skills.map(([key, label, ability]) => {
            const tier = training[key] ?? 0;
            return (
              <li key={key} className="grid grid-cols-2 items-center gap-x-2 gap-y-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                <label htmlFor={"skill-" + key} className="text-sm font-medium">
                  {label}<span className="block text-xs font-normal text-stone-600">{abilityLabels[ability]}</span>
                </label>
                <select className={field} id={"skill-" + key} value={tier} onChange={event => setTraining({ ...training, [key]: Number(event.target.value) as Training })}>
                  <option value={0}>Sin competencia</option>
                  <option value={1}>Competencia</option>
                  <option value={2}>Pericia</option>
                </select>
                <output aria-label={"Bonificador de " + label} className="text-sm font-semibold tabular-nums sm:pl-2">{signed(skillBonus(scores[ability], level, tier))}</output>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <p className="text-sm text-stone-700">Podés probar cualquier combinación. El ejemplo usa las características habituales de cada habilidad, sin validar qué competencias puede adquirir una clase.</p>
      <button type="button" className={secondary} onClick={reset}>Restablecer valores</button>
    </div>
  );
}

const baseTurn = { movement: 30, actionUsed: false, bonusUsed: false, reactionUsed: false };

export function TurnSimulator() {
  const [turn, setTurn] = useState(baseTurn);
  const [turnNumber, setTurnNumber] = useState(1);
  const [hasCunningAction, setHasCunningAction] = useState(false);

  function move(distance: number) {
    setTurn(current => current.movement < distance ? current : { ...current, movement: current.movement - distance });
  }

  function nextTurn() {
    setTurn(baseTurn);
    setTurnNumber(current => current + 1);
  }

  return (
    <div className={box}>
      <h3 className="text-lg font-bold">Simulá tu turno</h3>
      <p className="text-sm">Tu personaje tiene una velocidad de 30 pies. Podés repartir ese movimiento antes y después de actuar.</p>
      <p aria-live="polite" className="rounded-lg bg-white p-3 font-semibold">Turno {turnNumber} · Movimiento restante: {turn.movement} de 30 pies</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} disabled={turn.movement < 5} onClick={() => move(5)}>Mover 5 pies</button>
        <button type="button" className={button} disabled={turn.movement < 10} onClick={() => move(10)}>Mover 10 pies</button>
      </div>
      <div className="space-y-2 border-t border-amber-200 pt-3">
        <h4 className="font-semibold">Acción</h4>
        <p className="text-sm">Podés atacar, ayudar a alguien o usar otra acción que tengas disponible.</p>
        <button type="button" className={button} disabled={turn.actionUsed} onClick={() => setTurn(current => ({ ...current, actionUsed: true }))}>
          {turn.actionUsed ? "Acción usada" : "Atacar (usar acción)"}
        </button>
      </div>
      <div className="space-y-2 border-t border-amber-200 pt-3">
        <h4 className="font-semibold">Acción adicional</h4>
        <p className="text-sm">Solo podés hacer una si un rasgo, conjuro u otra regla te da esa opción.</p>
        <label className="flex cursor-pointer items-center gap-2 py-2 text-sm">
          <input type="checkbox" className="size-4 accent-amber-800" checked={hasCunningAction} onChange={event => setHasCunningAction(event.target.checked)} />
          Ejemplo: tenés Acción Astuta de pícaro y podés intentar esconderte
        </label>
        <button type="button" className={button} disabled={!hasCunningAction || turn.bonusUsed} onClick={() => setTurn(current => ({ ...current, bonusUsed: true }))}>
          {turn.bonusUsed ? "Acción adicional usada" : "Intentar esconderte"}
        </button>
      </div>
      <div className="space-y-2 border-t border-amber-200 pt-3">
        <h4 className="font-semibold">Reacción</h4>
        <p className="text-sm">Responde a un disparador, incluso fuera de tu turno. En este ejemplo, un enemigo sale de tu alcance y provoca un ataque de oportunidad.</p>
        <button type="button" className={button} disabled={turn.reactionUsed} onClick={() => setTurn(current => ({ ...current, reactionUsed: true }))}>
          {turn.reactionUsed ? "Reacción usada" : "Hacer ataque de oportunidad"}
        </button>
      </div>
      <p className="text-sm">Al comenzar tu próximo turno recuperás la posibilidad de usar una reacción.</p>
      <button type="button" className={secondary} onClick={nextTurn}>Comenzar siguiente turno</button>
    </div>
  );
}

const maxSlots = 3;
type WizardState = { slots: number; concentrating: boolean; message: string };
const startingWizard: WizardState = { slots: maxSlots, concentrating: false, message: "" };

export function WizardSimulator() {
  const [wizard, setWizard] = useState(startingWizard);

  function cast(concentration: boolean) {
    setWizard(current => {
      if (!current.slots) return current;
      return {
        slots: current.slots - 1,
        concentrating: current.concentrating || concentration,
        message: concentration
          ? current.concentrating ? "La nube anterior se disipa y empezás a concentrarte en la nueva." : "Empezás a concentrarte en Nube de niebla."
          : current.concentrating ? "Proyectil mágico no requiere concentración. La nube sigue activa." : "Lanzaste Proyectil mágico. No requiere concentración.",
      };
    });
  }

  return (
    <div className={box}>
      <h3 className="text-lg font-bold">Recursos de un mago de nivel 2</h3>
      <p className="text-sm">En este ejemplo, cada lanzamiento gasta un espacio de nivel 1. Probá lanzar Nube de niebla y después Proyectil mágico.</p>
      <div aria-live="polite" className="space-y-1 rounded-lg bg-white p-3">
        <p className="font-semibold tabular-nums">Espacios de nivel 1: {wizard.slots} de {maxSlots}</p>
        <p className="text-sm">Concentración: {wizard.concentrating ? "Nube de niebla activa" : "ningún conjuro activo"}</p>
        <p className="text-sm text-stone-700">{wizard.message}</p>
        {!wizard.slots && <p className="text-sm font-medium">Sin espacios para volver a lanzar estos conjuros.</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} disabled={!wizard.slots} onClick={() => cast(false)}>Lanzar Proyectil mágico</button>
        <button type="button" className={button} disabled={!wizard.slots} onClick={() => cast(true)}>Lanzar Nube de niebla</button>
        <button type="button" className={secondary} disabled={!wizard.concentrating} onClick={() => setWizard(current => ({ ...current, concentrating: false, message: "La nube se disipa. No recuperás el espacio gastado." }))}>Terminar concentración</button>
      </div>
      <p className="text-sm">Solo podés concentrarte en un conjuro a la vez. Si recibís daño, puede que tengas que hacer una salvación de Constitución para mantenerlo.</p>
      <button type="button" className={secondary} onClick={() => setWizard({ ...startingWizard, message: "Recuperaste tus espacios de conjuro. La nube ya terminó." })}>
        Realizar descanso largo
      </button>
    </div>
  );
}
