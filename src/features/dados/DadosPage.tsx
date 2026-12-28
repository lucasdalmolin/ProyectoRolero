import { ToolPage } from "../../components/ui/ToolPage";
import { Accordion } from "../../components/ui/Accordion";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

const dice = [4, 6, 8, 10, 12, 20, 100];
const uses: Record<number, string> = {4:"Daño de una daga.",6:"Daño de armas y conjuros.",8:"Daño de una espada larga a una mano.",10:"Daño de algunas armas y conjuros.",12:"Daño de una gran hacha.",20:"Ataques, pruebas de característica y salvaciones.",100:"Resultados del 1 al 100, normalmente con dos d10."};
const roll = (sides: number) => Math.floor(Math.random() * sides) + 1;
const signed = (n: number) => n < 0 ? " - " + Math.abs(n) : n > 0 ? " + " + n : "";
const button = "rounded-lg bg-brand px-4 py-3 font-medium text-on-brand disabled:opacity-40";
const shapes: Record<number,string> = {4:"50,5 96,89 4,89",6:"12,12 88,12 88,88 12,88",8:"50,3 94,50 50,97 6,50",10:"50,4 94,36 78,76 50,96 22,76 6,36",12:"50,3 95,36 78,90 22,90 5,36",20:"50,3 92,26 92,74 50,97 8,74 8,26",100:"50,4 94,36 78,76 50,96 22,76 6,36"};
const field = "w-full rounded-lg border border-border-strong bg-surface p-3";

export function DadosPage() {
  const navigate = useNavigate();
  const [doorRoll, setDoorRoll] = useState<number | null>(null);
  const [competence, setCompetence] = useState(0);
  const [attack, setAttack] = useState<number | null>(null);
  const [damage, setDamage] = useState<number[]>([]);
  const hit = attack !== null && attack !== 1 && (attack === 20 || attack + 5 >= 15);
  const [expression, setExpression] = useState("3d8 + 4");
  const [results, setResults] = useState<number[]>([]);
  const [healingExample, setHealingExample] = useState(false);
  const match = expression.trim().match(/^(\d{1,2})\s*d\s*(4|6|8|10|12|20|100)\s*(?:([+-])\s*(\d{1,3}))?$/i);
  const count = match ? Number(match[1]) : 0;
  const faces = match ? Number(match[2]) : 8;
  const modifier = match ? Number(match[4] ?? 0) * (match[3] === "-" ? -1 : 1) : 0;
  const valid = Boolean(match && count >= 1 && count <= 20);
  function change(value: string) { setExpression(value); setResults([]); setHealingExample(false); }
  const [mode, setMode] = useState<"normal" | "adv" | "dis">("normal");
  const [throws, setThrows] = useState<number[]>([]);
  const chosenIndex = throws.length === 2 && (mode === "adv" ? throws[1] > throws[0] : throws[1] < throws[0]) ? 1 : 0;
  const chosen = throws[chosenIndex];
  return <ToolPage title="Guía de dados" description="Conocé los dados, interpretá tiradas y experimentá con ejemplos." edition="D&D 5e (2014)" sections={[{id:"primera-tirada",title:"Tu primera tirada"},{id:"tipos-de-dados",title:"Conocé los dados"},{id:"modificadores",title:"Modificadores y competencia"},{id:"ataque-y-dano",title:"Ataque y daño"},{id:"ventaja-desventaja",title:"Ventaja y desventaja"},{id:"calculador",title:"Calculador de tiradas"}]}>
    <Accordion id="primera-tirada" title="1. Tu primera tirada" initiallyOpen>
      <p>No todas las acciones necesitan dados. Cuando el resultado es incierto, el director de juego (DM) puede pedirte una tirada. Imaginá que intentás abrir una puerta trabada por la fuerza. Para resolverlo usás un d20 (un dado de 20 caras).</p>
      <div className="my-4 grid grid-cols-2 gap-2"><div className="rounded-lg bg-surface-soft p-3">Clase de Dificultad (CD) <strong className="block text-2xl">15</strong></div><div className="rounded-lg bg-surface-soft p-3">Modificador de Fuerza <strong className="block text-2xl">+3</strong></div></div><p className="mb-3">Tirá un d20 y sumá 3. Si el total alcanza o supera 15, abrís la puerta.</p>
      <button className={button} onClick={()=>setDoorRoll(roll(20))}>Intentar abrir la puerta</button>
      {<div aria-live="polite" className="mt-4 rounded-lg bg-surface-soft p-4"><div className="flex items-center justify-center gap-3 text-center"><div><p className="text-2xl font-bold">{doorRoll??"?"}</p><p className="text-xs">d20</p></div><span>+</span><div><p className="text-2xl font-bold">3</p><p className="text-xs">Modificador de Fuerza</p></div><span>=</span><div><p className="text-2xl font-bold">{doorRoll===null?"?":doorRoll+3}</p><p className="text-xs">Total</p></div></div><p className="mt-3 text-center font-medium">{doorRoll===null?"Todavía no tiraste.":doorRoll+3>=15?"¡Abriste la puerta!":"La puerta sigue trabada."}</p></div>}
      <p className="mt-4 text-sm text-muted">¿De dónde sale ese +3? Lo veremos después de conocer los dados.</p>
</Accordion>
    <Accordion id="tipos-de-dados" title="2. Conocé los dados"><p>La letra d indica un dado y el número que sigue indica sus caras. Por ejemplo, d20 es un dado de 20 caras.</p>
      <dl className="my-4 grid grid-cols-1 gap-2 sm:grid-cols-2">{dice.map(d=><div key={d} className="rounded-lg border border-border p-3"><dt className="flex items-center gap-2 font-semibold"><svg aria-hidden="true" viewBox="0 0 100 100" className="h-12 w-12 shrink-0 text-brand"><polygon points={shapes[d]} fill="none" stroke="currentColor" strokeWidth="3"/><text x="50" y={d===4?66:59} textAnchor="middle" fontSize="25" fill="currentColor">{d===100?"00":d}</text></svg>d{d}</dt><dd className="text-sm text-muted">{uses[d]}</dd></div>)}</dl>
      <h3 className="font-semibold">¿Qué significa 3d8 + 4?</h3><p className="mt-2">Tirás tres dados de ocho caras, sumás sus resultados y agregás 4 una sola vez.</p>
</Accordion>
    <Accordion id="modificadores" title="3. Modificadores y competencia">
      <p className="mb-3">Las características describen las capacidades de tu personaje. Su puntuación determina un modificador que puede sumar o restar al dado. Si además tenés competencia en esa prueba, agregás tu bonificador de competencia.</p>
      <p>Tu pícaro de nivel 1 tiene Destreza 16. El director de juego (DM) te pide una prueba de Destreza (Sigilo).</p>
      <div className="my-4 space-y-2 rounded-lg bg-surface-soft p-4"><p>Destreza 16 → modificador +3</p><p>Bonificador de competencia de nivel 1: +2</p></div>
      <label className="flex items-center gap-2"><input type="checkbox" checked={competence===1} onChange={e=>setCompetence(e.target.checked?1:0)}/>Mi personaje tiene competencia en Sigilo</label>
      <p className="my-3">Sumás +3 de Destreza{competence===0?" sin agregar competencia.":" y +2 por competencia."}</p>
      <p className="my-4 text-center text-2xl font-bold">1d20 + {3+2*competence}</p>
      <button className={button} onClick={()=>{change("1d20 + "+(3+2*competence));navigate({hash:"#calculador"});}}>Probar en el calculador</button>
      <p className="mt-4 text-sm text-muted">Si el DM pide solamente una prueba de Destreza, normalmente usás +3. La competencia se agrega cuando corresponde a la prueba. Conocé las características de tu personaje en <Link className="font-medium text-brand underline" to="/herramientas/conceptos-y-reglas#caracteristicas">Conceptos y reglas básicas</Link>.</p>
</Accordion>
    <Accordion id="ataque-y-dano" title="4. Ataque y daño"><p>Atacás con una espada larga a una mano. Tu objetivo tiene Clase de Armadura (CA) 15: normalmente necesitás igualar o superar ese número para impactar. Tenés Fuerza 16 y competencia con el arma (+2).</p>
      <div className="mt-4 rounded-lg border border-border p-3"><h3 className="font-semibold">Paso 1 — ¿Impactás?</h3><p>1d20 + 3 de Fuerza + 2 de competencia.</p><p className="mt-2 text-sm">En un ataque, un 1 natural falla y un 20 natural impacta de forma crítica, independientemente del total. En una prueba de característica ordinaria de 2014, importa el total frente a la Clase de Dificultad (CD).</p>
      <button className={button+" mt-3"} onClick={()=>{setAttack(roll(20));setDamage([])}}>Tirar ataque</button>
      {attack!==null && <p aria-live="polite" className="my-3 font-medium">{attack} + 5 = {attack+5}. {attack===20?"¡Impacto crítico!":attack===1?"Un 1 natural falla automáticamente.":hit?"¡Impactaste!":"Fallaste."}</p>}
      </div><div className="mt-3 rounded-lg border border-border p-3"><h3 className="font-semibold">Paso 2 — ¿Cuánto daño hacés?</h3><p>{attack===20?"2d8 por el crítico":"1d8"} + 3 de Fuerza. No sumás competencia al daño de este ataque.</p>
      <button className={button+" mt-3"} disabled={!hit} onClick={()=>setDamage(Array.from({length:attack===20?2:1},()=>roll(8)))}>Tirar daño</button>
      {damage.length>0 && <p aria-live="polite" className="mt-3 font-semibold">{damage.join(" + ")} + 3 = {damage.reduce((a,b)=>a+b,3)} puntos de daño.</p>}
      {!hit && <p className="mt-2 text-sm">Primero necesitás impactar al objetivo.</p>}</div>
</Accordion>
    <Accordion id="ventaja-desventaja" title="5. Ventaja y desventaja"><p>Intentás pasar sin que un guardia te descubra. El director de juego (DM) fija una dificultad de 15 y tenés +3 de Sigilo.</p>
      <div className="my-4 grid grid-cols-3 gap-2">{(["normal","adv","dis"] as const).map(m=><button key={m} aria-pressed={mode===m} onClick={()=>{setMode(m);setThrows([])}} className={`rounded-lg border px-1 py-3 text-sm ${mode===m?"border-brand bg-brand-soft":"border-border-strong"}`}>{m==="normal"?"Normal":m==="adv"?"Ventaja":"Desventaja"}</button>)}</div>
      <p className="mb-2">{mode==="normal"?"El guardia vigila el camino.":mode==="adv"?"El guardia está distraído.":"El suelo está cubierto de ramas secas."}</p><p className="rounded-lg bg-surface-soft p-4">{mode==="normal"?"Tirá un d20.":mode==="adv"?"El DM te concede ventaja: tirá dos d20 y conservá el mayor.":"El DM determina que tenés desventaja: tirá dos d20 y conservá el menor."}</p>
      {throws.length>0 && <div aria-live="polite" className="my-4 space-y-3"><div className="flex flex-wrap gap-3">{throws.map((r,i)=><div key={i} className={`rounded-lg border p-3 ${i===chosenIndex?"border-brand":"border-border text-muted"}`}><p className="text-2xl font-bold">{r}</p><p className="text-xs">{i===chosenIndex?"Elegido":"Descartado"}</p></div>)}</div><p className="font-semibold">{chosen} + 3 = {chosen+3}</p><p>{chosen+3>=15?"¡Conseguiste pasar! Alcanzaste la dificultad.":"El guardia te descubre. No alcanzaste la dificultad."}</p></div>}
      <button className={button+" mt-4"} onClick={()=>setThrows(Array.from({length:mode==="normal"?1:2},()=>roll(20)))}>Intentar pasar</button>
</Accordion>
    <Accordion id="calculador" title="Calculador de tiradas"><p className="mb-4">Escribí una expresión de un conjuro o arma, o armala con los selectores.</p>
      <div className="mb-4 rounded-lg border border-border p-3">
        <h3 className="font-semibold">Ejemplo: curar heridas</h3>
        <p className="mt-1 text-sm">Lía, la <Link className="text-brand underline" to="/herramientas/conceptos-y-reglas#definir-personaje">druida</Link>, usa un conjuro de nivel 1 para curar a un compañero. Tira 1d8 y suma su modificador de Sabiduría (+3).</p>
        <button type="button" className="mt-3 rounded-lg border border-brand px-3 py-2 font-medium text-brand" onClick={()=>{change("1d8 + 3");setHealingExample(true)}}>Usar ejemplo de curación</button>
      </div>
      <label className="block text-sm font-medium">Expresión<input className={field} value={expression} onChange={e=>change(e.target.value)} placeholder="3d8 + 4"/></label>
      <div className="my-4 grid grid-cols-3 gap-2">
        <label className="text-sm">Cantidad<select className={field} value={valid?count:""} onChange={e=>change(e.target.value+"d"+faces+signed(modifier))}><option value="" disabled>Elegí</option>{Array.from({length:20},(_,i)=>i+1).map(n=><option key={n}>{n}</option>)}</select></label>
        <label className="text-sm">Dado<select className={field} value={faces} onChange={e=>change((valid?count:1)+"d"+e.target.value+signed(modifier))}>{dice.map(d=><option key={d} value={d}>d{d}</option>)}</select></label>
        <label className="text-sm">Modificador<input className={field} type="number" min="-999" max="999" value={modifier} onChange={e=>change((valid?count:1)+"d"+faces+signed(Number(e.target.value)))}/></label>
      </div>
      {valid ? <p className="rounded-lg bg-surface-soft p-4">Tirá {count} {count===1?"dado":"dados"} de {faces} caras{modifier===0?".":modifier>0?" y sumá "+modifier+" al total.":" y restá "+Math.abs(modifier)+" al total."}</p> : <p className="text-sm text-muted">Usá entre 1 y 20 dados de un mismo tipo y un modificador opcional. Ejemplo: 3d8 + 4.</p>}
      {results.length>0 && <div aria-live="polite" className="my-4 text-center"><p className="break-words text-xl font-semibold">{results.join(" + ")}{signed(modifier)} = {results.reduce((a,b)=>a+b,0)+modifier}</p>{healingExample && <p className="mt-2">Recupera hasta {results.reduce((a,b)=>a+b,0)+modifier} puntos de golpe, sin superar su máximo.</p>}</div>}
      <button className={button+" mt-4"} disabled={!valid} onClick={()=>setResults(Array.from({length:count},()=>roll(faces)))}>Realizar tirada</button>
</Accordion>
    <p className="text-sm text-muted">Contenido y ejemplos provisionales.</p>
  </ToolPage>;
}
