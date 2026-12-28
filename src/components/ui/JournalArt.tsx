import campfire from "../../assets/illustrations/campfire.webp";
import expedition from "../../assets/illustrations/expedition.webp";
import party from "../../assets/illustrations/party.webp";
import dice from "../../assets/illustrations/dice.webp";
import adventurer from "../../assets/illustrations/adventurer.webp";
import magic from "../../assets/illustrations/magic.webp";
import { ToolIcon } from "./ToolIcon";
import type { ToolIconName } from "./ToolIcon";

const art = { campfire, expedition, party, magic, dice, adventurer };
export type JournalArtName = keyof typeof art;

/** Public-domain illustrations by Gordy Higgins and OpenClipart; optimized locally for the web. */
export function JournalArt({ name, className = "", eager = false }: {
  name: JournalArtName; className?: string; eager?: boolean;
}) {
  return <img src={art[name]} alt="" decoding="async" loading={eager ? "eager" : "lazy"}
    className={"journal-art " + className} />;
}

export const toolArt: Partial<Record<ToolIconName, JournalArtName>> = {
  compass: "expedition", conversation: "party", scroll: "magic", d20: "dice", hood: "adventurer",
};

export function ChapterArt({ icon, className = "" }: { icon: ToolIconName; className?: string }) {
  const name = toolArt[icon];
  return <div aria-hidden="true" className={"chapter-art " + className}>
    {name ? <JournalArt name={name}/> : <ToolIcon name={icon} className="chapter-art-icon"/>}
  </div>;
}
