import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

export function ToolPage({ title, description, children, edition }: {
  title: string;
  description: string;
  children: ReactNode;
  edition?: string;
}) {
  return <div className="max-w-3xl space-y-6">
    <Link to="/" className="inline-flex items-center gap-1.5 text-brand underline underline-offset-4"><ArrowLeft size={16} aria-hidden="true"/>Volver al inicio</Link>
    <header className="space-y-2">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-muted">{description}</p>
      {edition && <p className="text-sm text-muted">{edition}</p>}
    </header>
    {children}
  </div>;
}
