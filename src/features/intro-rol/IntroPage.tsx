import { ToolPage } from "../../components/ui/ToolPage";
import { Guide } from "../../components/ui/Guide";
import { introSections } from "./content";
import { BranchingAdventure } from "../../components/ui/BranchingAdventure";
import { towerAdventure } from "./adventure";

export function IntroPage() {
  return <ToolPage title="Introducción a los juegos de rol" description="Descubrí qué es jugar rol y probalo por primera vez." sections={[...introSections.map(({id,title})=>({id,title})), {id:"adventure-title",title:"Miniaventura interactiva"}]}>
    <Guide sections={introSections} />
    <BranchingAdventure adventure={towerAdventure} />
    <p className="mt-6 text-sm text-muted">Contenido y ejemplos provisionales: se revisarán antes del lanzamiento.</p>
  </ToolPage>;
}
