import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { tools } from "../../data/tools";
import { ChapterArt } from "./JournalArt";

type SectionLink = { id: string; title: string };

export function ToolPage({ title, description, children, edition, sections = [] }: {
  title: string;
  description: string;
  children: ReactNode;
  edition?: string;
  sections?: SectionLink[];
}) {
  const { pathname, hash } = useLocation();
  const tool = tools.find(t => pathname === "/herramientas/" + t.slug);
  return <article className="journal-page">
    <Link to="/" className="journal-back"><ArrowLeft size={16} aria-hidden="true"/>Volver al inicio</Link>
    <header className="journal-chapter-header">
      <div>
        {edition && <p className="journal-edition">{edition}</p>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {tool && <ChapterArt icon={tool.icon}/>}
    </header>
    <div className={"journal-reading " + (sections.length ? "journal-reading-indexed" : "")}>
      {sections.length > 0 && <aside className="journal-index">
        <nav aria-label="En esta guía">
          <h2>En esta guía</h2>
          {sections.map(section => <Link key={section.id} to={{ pathname, hash: "#" + section.id }}
            aria-current={hash === "#" + section.id ? "location" : undefined}>{section.title}</Link>)}
        </nav>
      </aside>}
      <div className="journal-content space-y-6">{children}</div>
    </div>
  </article>;
}
