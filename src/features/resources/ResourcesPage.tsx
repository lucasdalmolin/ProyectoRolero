import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { JournalArt } from "../../components/ui/JournalArt";
import type { ReactNode } from "react";
import type { JournalArtName } from "../../components/ui/JournalArt";

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="resource-link">{children}<ArrowUpRight size={14} aria-hidden="true"/></a>;
}
function ArtCredit({ name, title, author, href, children, license }: {
  name: JournalArtName; title: string; author: string; href: string; children: ReactNode; license: ReactNode;
}) {
  return <article className="resource-credit">
    <JournalArt name={name}/>
    <div>
      <h3><SourceLink href={href}>{title}</SourceLink></h3>
      <p className="resource-author">{author}</p>
      <p>{children}</p>
      <p className="resource-license">{license}</p>
    </div>
  </article>;
}

export function ResourcesPage() {
  return <article className="resource-page">
    <Link to="/" className="journal-back"><ArrowLeft size={16} aria-hidden="true"/>Volver al inicio</Link>
    <header className="resource-heading">
      <h1>Recursos y agradecimientos</h1>
      <p>Rolero existe gracias al trabajo de artistas, diseñadores y comunidades que comparten sus creaciones. Queremos reconocer ese trabajo y dejar a mano las fuentes originales.</p>
    </header>
    <section aria-labelledby="art-credits">
      <h2 id="art-credits">Ilustraciones</h2>
      <div className="resource-art-list">
        <ArtCredit name="campfire" title="Public Domain Fantasy Art Pack" author="Gordy Higgins"
          href="https://gordyh.itch.io/public-domain-fantasy-art-pack" license="Dominio público · Recorte, reducción y conversión a WebP.">
          Los dibujos de la portada, la introducción, la partida, las reglas y el test vocacional provienen de su colección de fantasía. Gracias por compartirlos libremente.
        </ArtCredit>
        <ArtCredit name="dice" title="Dicedrawn" author="OpenClipart · distribuido por FreeSVG"
          href="https://freesvg.org/dicedrawn" license={<><SourceLink href="https://creativecommons.org/publicdomain/zero/1.0/">Dominio público (CC0)</SourceLink> · Selección de cuatro dados, reordenamiento y conversión a WebP.</>}>
          Ilustraciones de dados poliédricos publicadas en 2021. La ficha de FreeSVG no identifica al artista individual.
        </ArtCredit>
      </div>
    </section>
    <section aria-labelledby="icon-credits">
      <h2 id="icon-credits">Iconos y tipografías</h2>
      <dl className="resource-list">
        <div><dt><SourceLink href="https://game-icons.net/">Game-icons.net</SourceLink></dt><dd>Iconos de <SourceLink href="https://github.com/game-icons/icons/tree/master/lorc">Lorc</SourceLink> (compás, conversación, pergamino y capucha) y <SourceLink href="https://game-icons.net/1x1/delapouite/dice-twenty-faces-twenty.html">Delapouite</SourceLink> (d20). Adaptados sin fondo y con color de la interfaz. <SourceLink href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</SourceLink>.</dd></div>
        <div><dt><SourceLink href="https://lucide.dev/">Lucide</SourceLink></dt><dd>Iconos de navegación y controles. <SourceLink href="/licenses/lucide.txt">Licencia</SourceLink>.</dd></div>
        <div><dt><SourceLink href="https://fontsource.org/fonts/alegreya">Alegreya</SourceLink> · <SourceLink href="https://fontsource.org/fonts/source-sans-3">Source Sans 3</SourceLink></dt><dd>Tipografías del proyecto Alegreya (Huerta Tipográfica) y Adobe, respectivamente, distribuidas por Fontsource. <SourceLink href="/licenses/alegreya.txt">Licencia Alegreya</SourceLink> · <SourceLink href="/licenses/source-sans-3.txt">Licencia Source Sans 3</SourceLink>.</dd></div>
      </dl>
    </section>
    <section aria-labelledby="inspiration-credits">
      <h2 id="inspiration-credits">Inspiración visual</h2>
      <dl className="resource-list">
        <div><dt><SourceLink href="https://bardica.ar/">Bárdica</SourceLink></dt><dd>Inspiración original de Rolero por su forma de presentar herramientas de rol en español, con una identidad propia. Gracias por motivarnos a crear este proyecto.</dd></div>
        <div><dt><SourceLink href="https://www.adventure.game/">Quest</SourceLink></dt><dd>Referencia para una navegación simple y una bienvenida accesible al mundo del rol.</dd></div>
        <div><dt><SourceLink href="https://cairnrpg.com/">Cairn</SourceLink></dt><dd>Referencia para la organización editorial, la lectura por capítulos y la identidad de manual de aventuras.</dd></div>
      </dl>
      <p className="resource-note">Son proyectos independientes que nos inspiran; no utilizamos sus ilustraciones ni reproducimos sus interfaces.</p>
    </section>
    <section aria-labelledby="rules-sources">
      <h2 id="rules-sources">Fuentes de consulta</h2>
      <dl className="resource-list">
        <div><dt><SourceLink href="https://www.dndbeyond.com/sources/dnd/basic-rules-2014">D&D Basic Rules (2014)</SourceLink></dt><dd>Referencia para las explicaciones de reglas de esta versión de Rolero.</dd></div>
        <div><dt><SourceLink href="https://dnd.wizards.com/es/resources/systems-reference-document">Documento de referencia del sistema (SRD)</SourceLink></dt><dd>Documentación de referencia y licencias publicadas por Wizards of the Coast.</dd></div>
      </dl>
      <p className="resource-note">Rolero es un proyecto independiente y no está afiliado a Wizards of the Coast. La revisión definitiva de fuentes educativas sigue en curso.</p>
    </section>
  </article>;
}
