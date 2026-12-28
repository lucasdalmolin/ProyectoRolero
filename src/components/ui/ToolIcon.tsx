import compass from "../../assets/icons/compass.svg";
import conversation from "../../assets/icons/conversation.svg";
import d20 from "../../assets/icons/d20.svg";
import scroll from "../../assets/icons/scroll.svg";
import hood from "../../assets/icons/hood.svg";

const icons = { compass, conversation, d20, scroll, hood };
export type ToolIconName = keyof typeof icons;

/** Decorative icon: the adjacent visible text supplies the accessible name. */
export function ToolIcon({ name, className = "" }: { name: ToolIconName; className?: string }) {
  const url = `url("${icons[name]}")`;
  return (
    <span
      aria-hidden="true"
      className={"inline-block size-8 shrink-0 bg-current " + className}
      style={{ maskImage: url, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }}
    />
  );
}
