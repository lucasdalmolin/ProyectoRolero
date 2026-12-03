import { useState } from "react";
import { Link } from "react-router";
import { CharacterSimulator, TurnSimulator, WizardSimulator } from "./Simulators";

const categories = [
  ["personaje", "Tu personaje"],
  ["tiradas", "Cómo funcionan las tiradas"],
  ["combate", "Combate"],
  ["magia", "Magia y descansos"],
] as const;

const panel = "space-y-4 rounded-xl border border-stone-200 bg-white p-4 sm:p-6";
const heading = "text-xl font-semibold";
const accent = "font-medium text-amber-800 underline underline-offset-2";

export function RulesPage() {
  const [selected, setSelected] = useState<(typeof categories)[number][0]>("personaje");

  return (
    <div className="max-w-3xl space-y-6">
      <Link to="/" className={accent}>← Volver al inicio</Link>

      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-800">Guía de consulta · D&amp;D 5e (2014)</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Conceptos y reglas básicas</h1>
        <p className="text-stone-600">Consultá una regla durante la partida o probá cómo funciona sin tener que armar una ficha completa.</p>
      </header>

      <nav aria-label="Categorías de reglas" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {categories.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={selected === key}
            aria-controls={key}
            onClick={() => setSelected(key)}
            className={"min-h-12 rounded-lg border px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 " +
              (selected === key ? "border-amber-800 bg-amber-50 text-amber-900" : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50")}
          >
            {label}
          </button>
        ))}
      </nav>

      <section id="personaje" aria-labelledby="personaje-titulo" className={panel} hidden={selected !== "personaje"}>
        <h2 id="personaje-titulo" className={heading}>Tu personaje</h2>
        <p>Las seis características describen tus capacidades. Cada puntuación da un <strong>modificador</strong>: con Destreza 16, por ejemplo, sumás +3 a las pruebas que usen Destreza.</p>
        <p>Una <strong>habilidad</strong> indica en qué se aplica una característica. Si tenés competencia en esa habilidad, sumás también tu bonificador de competencia. Con Pericia, lo sumás dos veces.</p>
        <details className="rounded-lg bg-stone-100 p-3">
          <summary className="cursor-pointer font-semibold">Clase, subclase, especie y trasfondo</summary>
          <div className="mt-3 space-y-2 text-sm">
            <p>Tu <strong>clase</strong> define buena parte de lo que podés hacer. La <strong>subclase</strong> es una especialización: un druida del Círculo de la Luna, por ejemplo, se enfoca en transformarse.</p>
            <p>La <strong>especie</strong> aporta rasgos como tamaño o sentidos. El <strong>trasfondo</strong> cuenta qué hacías antes de aventurarte. A medida que subís de <strong>nivel</strong>, ganás recursos y capacidades. Algunas mesas llevan la cuenta de la experiencia; otras suben de nivel al alcanzar un hito de la historia.</p>
            <p><strong>2014 y 2024:</strong> el druida elige su subclase en nivel 2 con las reglas de 2014 y en <a href="https://www.dndbeyond.com/posts/1755-the-2024-circle-of-the-moon-druid-and-changes-to" className={accent}>nivel 3 con las de 2024</a>.</p>
          </div>
        </details>
        <CharacterSimulator />
      </section>

      <section id="tiradas" aria-labelledby="tiradas-titulo" className={panel} hidden={selected !== "tiradas"}>
        <h2 id="tiradas-titulo" className={heading}>Cómo funcionan las tiradas</h2>
        <dl className="space-y-4">
          <div><dt className="font-semibold">Prueba de característica</dt><dd>Intentás algo incierto: por ejemplo, pasar sin que un guardia te escuche. Tirás un d20, aplicás tu modificador y sumás competencia si corresponde.</dd></div>
          <div><dt className="font-semibold">Tirada de salvación</dt><dd>Intentás resistir algo que te sucede, como el efecto de un conjuro. Usás la característica que indique el efecto y sumás competencia solo si sos competente en esa salvación.</dd></div>
          <div><dt className="font-semibold">Tirada de ataque</dt><dd>Sirve para saber si impactás. Comparás el resultado con la Clase de Armadura del objetivo. La tirada de daño, cuando corresponde, se hace aparte.</dd></div>
        </dl>
        <p className="rounded-lg bg-stone-100 p-3">En una prueba o salvación, igualar o superar la Clase de Dificultad (CD) alcanza. Por ejemplo, un 12 en el dado más un bonificador de +3 da 15: alcanza una CD 15.</p>
        <p>Para probar un ataque o ver qué cambia con ventaja y desventaja, andá a la <Link to="/herramientas/guia-de-dados" className={accent}>Guía de dados</Link>.</p>
      </section>

      <section id="combate" aria-labelledby="combate-titulo" className={panel} hidden={selected !== "combate"}>
        <h2 id="combate-titulo" className={heading}>Combate</h2>
        <p>La iniciativa ordena los turnos. Cuando empieza un combate, normalmente tirás un d20 y aplicás tu modificador de Destreza; se juega de mayor a menor.</p>
        <p>La <strong>Clase de Armadura</strong> indica lo difícil que es que te impacten. Los <strong>puntos de golpe</strong> indican cuánto daño podés soportar: un golpe puede reducirlos, pero que un ataque impacte no te dice por sí solo cuánto daño hace.</p>
        <TurnSimulator />
      </section>

      <section id="magia" aria-labelledby="magia-titulo" className={panel} hidden={selected !== "magia"}>
        <h2 id="magia-titulo" className={heading}>Magia y descansos</h2>
        <p>Un espacio de conjuro es un recurso para lanzar magia. No es lo mismo que un conjuro preparado ni que la concentración, que mantiene ciertos efectos activos. Los <strong>trucos</strong> son conjuros que no gastan espacios.</p>
        <WizardSimulator />
        <p className="text-sm text-stone-600">Un descanso corto y uno largo no devuelven lo mismo. Algunas clases tienen excepciones; por ejemplo, Recuperación Arcana permite que el mago recupere algunos espacios después de un descanso corto. Este simulador no incluye esa excepción.</p>
      </section>

      <footer className="space-y-2 text-sm text-stone-600">
        <p>Ejemplos simplificados de la edición 2014. Consultá con tu mesa qué edición y variantes usan.</p>
        <p>Traducción, adaptación y ejemplos propios.</p>
        <p>
          Esta obra incluye materiales extraídos del <a href="https://dnd.wizards.com/es/resources/systems-reference-document" className={accent}>Documento de referencia del sistema 5.1</a> (“SRD 5.1”) de Wizards of the Coast LLC, que está disponible en el enlace anterior.
          {" "}<span lang="en">The SRD 5.1 is licensed under the <a href="https://creativecommons.org/licenses/by/4.0/legalcode" className={accent}>Creative Commons Attribution 4.0 International License</a>.</span>
        </p>
      </footer>
    </div>
  );
}
