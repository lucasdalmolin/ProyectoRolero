import type { ReactNode } from "react";
import { Link } from "react-router";

export function ToolPage({ title, description, children, edition }: {
  title: string;
  description: string;
  children: ReactNode;
  edition?: string;
}) {
  return <div className="max-w-3xl space-y-6">
    <Link to="/" className="inline-block text-amber-800 underline underline-offset-4">← Volver al inicio</Link>
    <header className="space-y-2">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-stone-600">{description}</p>
      {edition && <p className="text-sm text-stone-600">{edition}</p>}
    </header>
    {children}
  </div>;
}
