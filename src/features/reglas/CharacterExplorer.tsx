import { useState } from "react";
const abilities = [
 ["Fuerza","FUE","Capacidad física.","Levantar objetos, trepar o empujar una puerta."],
 ["Destreza","DES","Agilidad y coordinación.","Moverte en silencio o mantener el equilibrio."],
 ["Constitución","CON","Resistencia física.","Resistir un veneno o mantener la concentración."],
 ["Inteligencia","INT","Razonamiento y conocimiento.","Investigar pistas o recordar información."],
 ["Sabiduría","SAB","Percepción e intuición.","Detectar peligros o seguir rastros."],
 ["Carisma","CAR","Expresión e influencia.","Convencer, engañar o entretener."]
] as const;
const situations = [
 ["Escalar una muralla","Fuerza","Atletismo","Usás tu fuerza física para trepar."],
 ["Escabullirte de un guardia","Destreza","Sigilo","Intentás moverte sin llamar la atención."],
 ["Investigar una habitación","Inteligencia","Investigación","Relacionás pistas para sacar conclusiones."],
 ["Detectar una emboscada","Sabiduría","Percepción","Prestás atención a tu entorno."],
 ["Negociar con un comerciante","Carisma","Persuasión","Intentás convencerlo con tus argumentos."],
 ["Resistir un veneno","Constitución","Salvación de Constitución","Intentás resistir sus efectos."]
] as const;
export function CharacterExplorer(){
 const [ability,setAbility]=useState(0);
 const [situation,setSituation]=useState(0);
 const a=abilities[ability], s=situations[situation];
 return <div className="space-y-6">
 <section className="space-y-3"><h3 className="text-lg font-semibold">Las seis características</h3><p className="text-sm text-stone-600">Elegí una para conocer qué representa.</p>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{abilities.map(([name,short],i)=><button key={short} type="button" aria-pressed={ability===i} onClick={()=>setAbility(i)} className={"min-w-0 rounded-lg border p-3 text-center "+(ability===i?"border-amber-800 bg-amber-50":"border-stone-300")}><span className="block font-semibold">{name}</span><span className="text-xs text-stone-600">{short}</span></button>)}</div>
 <div aria-live="polite" className="space-y-2 rounded-lg bg-stone-100 p-4"><h4 className="font-semibold">{a[0]}</h4><p>{a[2]}</p><p className="text-sm"><strong>Ejemplos:</strong> {a[3]}</p></div></section>
 <section className="space-y-3 border-t border-stone-200 pt-5"><h3 className="text-lg font-semibold">¿Qué querés hacer?</h3><label className="block text-sm">Elegí una situación<select className="mt-2 w-full rounded-lg border border-stone-300 bg-white p-3" value={situation} onChange={e=>setSituation(Number(e.target.value))}>{situations.map(([name],i)=><option key={name} value={i}>{name}</option>)}</select></label>
 <div aria-live="polite" className="space-y-2 rounded-lg bg-stone-100 p-4"><p className="text-xs text-stone-600">Posible tirada</p><p className="font-semibold">{s[1]} · {s[2]}</p><p>{s[3]}</p></div><p className="text-sm text-stone-600">El director de juego (DM) determina qué tirada corresponde según la situación.</p></section>
 </div>;
}
