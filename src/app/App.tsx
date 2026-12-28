import { ChevronRight, Menu, X } from "lucide-react";
import { ToolIcon } from "../components/ui/ToolIcon";
import { RulesPage } from "../features/reglas/RulesPage";
import { DadosPage } from "../features/dados/DadosPage";
import { PartidaPage } from "../features/partida/PartidaPage";
import { IntroPage } from "../features/intro-rol/IntroPage";
import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigationType } from "react-router";
import { tools } from "../data/tools";
const learning = tools.filter(t=>t.category==="Aprendé a jugar" && t.available);
function ToolMenu(){
 const [open,setOpen]=useState(false);
 const {pathname}=useLocation();
 const close=()=>setOpen(false);
 const trigger=useRef<HTMLButtonElement>(null);
 return <><button ref={trigger} onKeyDown={e=>{if(e.key==="Escape")close()}} type="button" aria-label={open?"Cerrar menú":"Abrir menú"} aria-expanded={open} aria-controls="tool-menu" className="rounded-lg border border-border-strong p-3" onClick={()=>setOpen(v=>!v)}>{open?<X size={24} aria-hidden="true"/>:<Menu size={24} aria-hidden="true"/>}</button>{open&&<div id="tool-menu" onKeyDown={e=>{if(e.key==="Escape"){close();trigger.current?.focus()}}} className="w-full basis-full border-t border-border pt-3"><Link className="block rounded-lg p-3" to="/" onClick={close}>Inicio</Link><p className="px-3 pt-3 text-xs font-semibold text-muted">APRENDÉ A JUGAR</p>{learning.map(t=><Link key={t.slug} to={"/herramientas/"+t.slug} aria-current={pathname==="/herramientas/"+t.slug?"page":undefined} onClick={close} className={"block rounded-lg p-3 "+(pathname==="/herramientas/"+t.slug?"bg-brand-soft font-semibold":"hover:bg-surface-soft")}>{t.title}</Link>)}<p className="mt-2 border-t border-border px-3 pt-3 text-xs font-semibold text-muted">DESCUBRÍ TU PERSONAJE</p><p className="p-3 text-sm text-muted">Test Vocacional · Próximamente</p><Link className="block border-t border-border p-3" to="/acerca-de" onClick={close}>Acerca de Rolero</Link></div>}</>;
}
const continuationQuestions = [
  "¿Querés saber cómo es una partida real?",
  "¿Querés practicar cómo se resuelven las tiradas?",
  "¿Querés entender mejor a tu personaje y sus reglas?",
];
function ContinueLearning(){
  const {pathname}=useLocation();
  const index=learning.findIndex(t=>pathname==="/herramientas/"+t.slug);
  if(index<0)return null;
  const next=learning[index+1];
  return <section className="mt-8 max-w-3xl rounded-xl border border-border bg-surface p-5">
    <h2 className="mb-2 text-xl font-semibold">{next?continuationQuestions[index]:"Seguí explorando Rolero"}</h2>
    <p className="mb-4 text-muted">{next?next.description:"Podés volver a cualquier herramienta cuando necesites consultar una regla o practicar."}</p>
    <div className="flex flex-wrap items-center gap-4">
      {next&&<Link className="rounded-lg bg-brand px-4 py-3 text-on-brand" to={"/herramientas/"+next.slug}>{next.title} →</Link>}
      <Link className="text-brand underline" to="/">Ver todas las herramientas</Link>
    </div>
  </section>
}
function Home(){return <><h1 className="mb-3 text-4xl font-bold">Descubrí los juegos de rol</h1><p className="text-muted">Aprendé a jugar desde cero con guías breves y ejemplos interactivos.</p><p className="mb-8 mt-2 text-sm text-muted">Gratis y sin necesidad de registrarte.</p>{(["Aprendé a jugar","Descubrí tu personaje"] as const).map(category=><section key={category} className="mb-8"><h2 className="mb-4 text-2xl font-semibold">{category}</h2><div className="grid gap-3 sm:grid-cols-2">{tools.filter(t=>t.category===category).map(t=>{const body=<><span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent sm:size-12"><ToolIcon name={t.icon}/></span><div className="min-w-0 flex-1">{t.slug==="introduccion-al-rol"&&<p className="mb-2 text-xs font-medium text-brand">Recomendado para empezar</p>}<h3 className="mb-2 text-lg font-semibold">{t.title}</h3><p className="text-sm text-muted">{t.description}</p>{!t.available&&<p className="mt-2 text-sm text-muted">Próximamente</p>}</div>{t.available&&<ChevronRight aria-hidden="true" className="shrink-0 text-muted" size={20}/>}</>;const style="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 sm:p-5";return t.available?<Link key={t.slug} className={style+" hover:border-brand hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"} to={"/herramientas/"+t.slug}>{body}</Link>:<article key={t.slug} className={style}>{body}</article>})}</div></section>)}</>}
function About(){return <div className="max-w-2xl space-y-4"><h1 className="text-3xl font-bold">Acerca de Rolero</h1><p>Rolero te ayuda a descubrir los juegos de rol de mesa, incluso si nunca jugaste.</p><p>Encontrá guías breves y ejemplos interactivos, con D&D 5e (2014) como referencia para las reglas. Podés explorar a tu ritmo, gratis y sin registrarte.</p><Link className="text-brand underline" to="/">Explorá las herramientas</Link><section className="border-t border-border pt-4 text-sm text-muted space-y-2"><h2 className="font-semibold text-ink text-lg">Créditos visuales</h2><p>Iconos de <a className="text-brand underline" href="https://game-icons.net/">Game-icons.net</a>: <a className="text-brand underline" href="https://github.com/game-icons/icons/tree/master/lorc">Lorc</a> (compás, conversación, pergamino y capucha) y Delapouite (<a className="text-brand underline" href="https://game-icons.net/1x1/delapouite/dice-twenty-faces-twenty.html">d20</a>). Adaptados sin fondo y con color de la interfaz. Licencia <a className="text-brand underline" href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</p><p>Iconos de interfaz: <a className="text-brand underline" href="/licenses/lucide.txt">Lucide</a>. Fuentes: <a className="text-brand underline" href="/licenses/alegreya.txt">Alegreya</a> y <a className="text-brand underline" href="/licenses/source-sans-3.txt">Source Sans 3</a>.</p></section></div>}
export function App(){
  const {pathname,hash,key,state}=useLocation();
  const navigationType=useNavigationType();
  const main=useRef<HTMLElement>(null);
  useEffect(()=>{
    // Category buttons remain focused when the visitor switches panels.
    if(navigationType==="PUSH" && state?.categorySelection)return;
    const frame=requestAnimationFrame(()=>{
      const target=hash ? document.getElementById(hash.slice(1)) : null;
      if(target && !target.closest("[hidden]")){
        // Open the addressed disclosure (and any containing disclosures).
        let parent=target.closest("details");
        while(parent){
          parent.open=true;
          parent=parent.parentElement?.closest("details") ?? null;
        }
        const focusTarget=target instanceof HTMLDetailsElement ? target.querySelector("summary") : target;
        if(focusTarget instanceof HTMLElement){
          if(!focusTarget.matches("summary,button,a,input,select,[tabindex]"))focusTarget.tabIndex=-1;
          focusTarget.focus({preventScroll:true});
        }
        target.scrollIntoView({block:"start"});
      }else{
        window.scrollTo(0,0);
        main.current?.focus({preventScroll:true});
      }
    });
    return ()=>cancelAnimationFrame(frame);
  },[pathname,hash,key,state,navigationType]);return <div className="flex min-h-screen flex-col"><header className="border-b border-border bg-surface"><nav aria-label="Navegación principal" className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-5 py-4 sm:gap-6"><Link to="/" className="mr-auto font-heading text-2xl font-bold">Rolero</Link><ToolMenu key={pathname}/></nav></header><main ref={main} tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-5 py-10"><Routes><Route path="/" element={<Home/>}/><Route path="/acerca-de" element={<About/>}/><Route path="/herramientas/introduccion-al-rol" element={<IntroPage/>}/><Route path="/herramientas/como-funciona-una-partida" element={<PartidaPage/>}/><Route path="/herramientas/guia-de-dados" element={<DadosPage/>}/><Route path="/herramientas/conceptos-y-reglas" element={<RulesPage/>}/><Route path="*" element={<><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></>}/></Routes><ContinueLearning/></main><footer className="mt-auto border-t border-border bg-surface"><div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-muted"><span>Rolero · Versión v{__APP_VERSION__}</span><span title="Identificador único generado al compilar">Build {__BUILD_ID__} (UTC)</span></div></footer></div>}
