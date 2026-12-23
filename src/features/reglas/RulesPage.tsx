import { useState } from "react";
import { Link } from "react-router";
import { CharacterExplorer } from "./CharacterExplorer";
import { TurnSimulator, WizardSimulator } from "./Simulators";

const categories = [
  ["personaje", "Personaje"],
  ["tiradas", "Tiradas"],
  ["combate", "Combate"],
  ["magia", "Magia y descansos"],
] as const;

const panel = "space-y-4 rounded-xl border border-stone-200 bg-white p-4 sm:p-6";
const heading = "text-xl font-semibold";
const accordion = "rounded-lg border border-stone-200 bg-stone-50 p-3";
const accent = "font-medium text-amber-800 underline underline-offset-2";

export function RulesPage() {
  const [selected, setSelected] = useState<(typeof categories)[number][0]>("personaje");

  return (
    <div className="max-w-3xl space-y-6">
      <Link to="/" className={accent}>← Volver al inicio</Link>

      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-800">Guía de consulta · D&amp;D 5e (2014)</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Conceptos y reglas básicas</h1>
        <p className="text-stone-600">Descubrí cómo funciona tu personaje y consultá las reglas esenciales sin armar una ficha completa.</p>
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
        <p>Las características describen tus capacidades. Las habilidades representan formas concretas de aplicarlas.</p>
        <details className={accordion} open>
          <summary className="cursor-pointer font-semibold">¿Qué define a tu personaje?</summary>
          <div className="mt-3 space-y-3 text-sm">
            <p>Conocé a Lía, una druida elfa que creció en el bosque, con las reglas de 2014.</p>
            <dl className="grid gap-2 sm:grid-cols-2">
              {[
                ["Clase: druida", "Define lo que puede hacer: Lía usa magia de la naturaleza."],
                ["Subclase: Círculo de la Luna", "Una especialización de su clase; mejora sus transformaciones."],
                ["Especie: elfa", "Aporta rasgos como sus sentidos y su tamaño."],
                ["Trasfondo: ermitaña", "Cuenta cómo vivía antes de aventurarse y aporta competencias."],
              ].map(([name, description]) => (
                <div key={name} className="rounded-lg bg-white p-3">
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-1">{description}</dd>
                </div>
              ))}
            </dl>
            <p>Con cada nivel gana recursos o capacidades. Según la mesa, avanza por experiencia o hitos de la historia.</p>
            <aside className="rounded-lg border-l-4 border-amber-700 bg-amber-50 p-3">
              <h3 className="font-semibold">Diferencia entre ediciones</h3>
              <p className="mt-1">En 2014, la subclase se elige en distintos niveles según la clase: el druida la elige en nivel 2. En 2024, las clases eligen su subclase en nivel 3. <a href="https://www.dndbeyond.com/posts/1810-updates-in-the-players-handbook-2024" className={accent}>Más sobre los cambios de 2024</a>.</p>
            </aside>
          </div>
        </details>
        <CharacterExplorer />
      </section>

      <section id="tiradas" aria-labelledby="tiradas-titulo" className={panel} hidden={selected !== "tiradas"}>
        <h2 id="tiradas-titulo" className={heading}>Tiradas</h2>
        <dl className="space-y-4">
          <div><dt className="font-semibold">Prueba de característica</dt><dd>Intentás algo cuyo resultado es incierto, como convencer a un guardia.</dd></div>
          <div><dt className="font-semibold">Tirada de salvación</dt><dd>Intentás resistir o evitar un efecto, como un veneno.</dd></div>
          <div><dt className="font-semibold">Tirada de ataque</dt><dd>Intentás impactar a un objetivo, como atacar a un enemigo con una espada.</dd></div>
        </dl>
        <p className="rounded-lg bg-stone-100 p-3">En una prueba o salvación, la Clase de Dificultad (CD) es el número que tenés que igualar o superar. En un ataque, comparás con la Clase de Armadura (CA); el daño se calcula aparte.</p>
        <p>¿Querés aprender cómo se resuelven estas tiradas? Consultá la <Link to="/herramientas/guia-de-dados" className={accent}>Guía de dados</Link>.</p>
      </section>

      <section id="combate" aria-labelledby="combate-titulo" className={panel} hidden={selected !== "combate"}>
        <h2 id="combate-titulo" className={heading}>Combate</h2>
        <p>La iniciativa ordena los turnos. Cuando empieza un combate, normalmente tirás un d20 y aplicás tu modificador de Destreza; se juega de mayor a menor.</p>
        <p>La <strong>Clase de Armadura</strong> indica lo difícil que es que te impacten. Los <strong>puntos de golpe</strong> indican cuánto daño podés soportar: un golpe puede reducirlos, pero que un ataque impacte no te dice por sí solo cuánto daño hace.</p>
        <details className={accordion}>
          <summary className="cursor-pointer font-semibold">Ronda y turno</summary>
          <p className="mt-2 text-sm">Una ronda representa aproximadamente seis segundos en el juego. Cada participante tiene su turno durante esa ronda; cuando todos jugaron, empieza la siguiente.</p>
        </details>
        <TurnSimulator />
        <details className={accordion}>
          <summary className="cursor-pointer font-semibold">¿Qué pasa si llegás a 0 puntos de golpe?</summary>
          <p className="mt-2 text-sm">Si no morís de inmediato, normalmente quedás inconsciente. Al comenzar tu turno hacés una salvación contra muerte: tres éxitos te estabilizan y tres fallos provocan tu muerte. Recuperar puntos de golpe termina este proceso.</p>
        </details>
      </section>

      <section id="magia" aria-labelledby="magia-titulo" className={panel} hidden={selected !== "magia"}>
        <h2 id="magia-titulo" className={heading}>Magia y descansos</h2>
        <p>Un espacio de conjuro es un recurso para lanzar magia. No es lo mismo que un conjuro preparado ni que la concentración, que mantiene ciertos efectos activos. Los <strong>trucos</strong> son conjuros que no gastan espacios.</p>
        <WizardSimulator />
        <details className={accordion}>
          <summary className="cursor-pointer font-semibold">Conjuros preparados y conocidos</summary>
          <p className="mt-2 text-sm">Según la clase, tenés conjuros conocidos o elegís cuáles preparar. Eso define qué magia podés usar; los espacios son el recurso que gastás al lanzarla. Podés lanzar el mismo conjuro varias veces si tenés espacios disponibles.</p>
        </details>
        <details className={accordion}>
          <summary className="cursor-pointer font-semibold">Descanso corto y largo</summary>
          <div className="mt-2 space-y-2 text-sm">
            <p><strong>Corto:</strong> al menos una hora de reposo. Podés gastar dados de golpe para curarte; ciertas capacidades se recuperan según tu clase.</p>
            <p><strong>Largo:</strong> al menos ocho horas, según las reglas de 2014. Al completarlo recuperás todos tus puntos de golpe y hasta la mitad de tus dados de golpe totales (mínimo uno); cada clase determina otros recursos que recupera.</p>
          </div>
        </details>
        <details className={accordion}>
          <summary className="cursor-pointer font-semibold">¿Qué son los dados de golpe?</summary>
          <p className="mt-2 text-sm">Son dados que dependen de tu clase y nivel. Durante un descanso corto podés gastar uno, tirar el dado y sumar tu modificador de Constitución para recuperar puntos de golpe. Podés repetirlo mientras tengas dados disponibles.</p>
        </details>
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
