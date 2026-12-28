import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { ChapterArt, JournalArt } from "../components/ui/JournalArt";
import { ToolIcon } from "../components/ui/ToolIcon";
import { RulesPage } from "../features/reglas/RulesPage";
import { DadosPage } from "../features/dados/DadosPage";
import { PartidaPage } from "../features/partida/PartidaPage";
import { IntroPage } from "../features/intro-rol/IntroPage";
import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigationType } from "react-router";
import { tools } from "../data/tools";
const learning = tools.filter(t=>t.category==="Aprendé a jugar" && t.available);
const navLabels = ["Introducción", "La partida", "Dados", "Reglas"];
function ToolMenu(){
 const [open,setOpen]=useState(false);
 const {pathname}=useLocation();
 const close=()=>setOpen(false);
 const trigger=useRef<HTMLButtonElement>(null);
 const isCurrent=(slug:string)=>pathname==="/herramientas/"+slug;
 return <>
   <div className="desktop-navigation">
     {learning.map((t,i)=><Link key={t.slug} to={"/herramientas/"+t.slug} aria-current={isCurrent(t.slug)?"page":undefined}>{navLabels[i]}</Link>)}
     <Link to="/acerca-de" aria-current={pathname==="/acerca-de"?"page":undefined}>Acerca de</Link>
   </div>
   <button ref={trigger} onKeyDown={e=>{if(e.key==="Escape")close()}} type="button" aria-label={open?"Cerrar menú":"Abrir menú"} aria-expanded={open} aria-controls="tool-menu" className="mobile-menu-trigger" onClick={()=>setOpen(v=>!v)}>{open?<X size={24} aria-hidden="true"/>:<Menu size={24} aria-hidden="true"/>}</button>
   <div id="tool-menu" hidden={!open} onKeyDown={e=>{if(e.key==="Escape"){close();trigger.current?.focus()}}} className="mobile-navigation">
     <Link to="/" onClick={close} aria-current={pathname==="/"?"page":undefined}>Inicio</Link>
     {learning.map(t=><Link key={t.slug} to={"/herramientas/"+t.slug} aria-current={isCurrent(t.slug)?"page":undefined} onClick={close}><ToolIcon name={t.icon} className="size-5"/>{t.title}</Link>)}
     <Link to="/acerca-de" onClick={close} aria-current={pathname==="/acerca-de"?"page":undefined}>Acerca de Rolero</Link>
   </div>
 </>;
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
  return <section className="journal-continuation">
    <h2 className="mb-2 text-xl font-semibold">{next?continuationQuestions[index]:"Seguí explorando Rolero"}</h2>
    <p className="mb-4 text-muted">{next?next.description:"Podés volver a cualquier herramienta cuando necesites consultar una regla o practicar."}</p>
    <div className="flex flex-wrap items-center gap-4">
      {next&&<Link className="rounded-lg bg-brand px-4 py-3 text-on-brand" to={"/herramientas/"+next.slug}>{next.title} →</Link>}
      <Link className="text-brand underline" to="/">Ver todas las herramientas</Link>
    </div>
  </section>
}
function Home(){
 const first=learning[0];
 const future=tools.find(t=>!t.available)!;
 return <>
   <section className="journal-hero">
     <div className="hero-copy">
       <h1>Descubrí los<br className="hidden sm:block"/> juegos de rol</h1>
       <p>Aprendé a jugar desde cero con guías breves y ejemplos interactivos.</p>
       <Link className="journal-primary" to={"/herramientas/"+first.slug}>Empezá a explorar <ArrowRight size={18} aria-hidden="true"/></Link>
       <p className="hero-note">Gratis y sin necesidad de registrarte.</p>
     </div>
     <JournalArt name="campfire" eager className="hero-art"/>
   </section>
   <section className="journal-catalog" aria-labelledby="catalog-title">
     <h2 id="catalog-title" className="journal-section-title">Aprendé a jugar</h2>
     <div className="chapter-grid">
       {learning.map(t=><Link key={t.slug} to={"/herramientas/"+t.slug} className="chapter-card">
         <ChapterArt icon={t.icon}/>
         <div className="chapter-copy">
           <h3>{t.title}</h3><p>{t.description}</p>
           <span className="chapter-link">Explorar <ChevronRight size={16} aria-hidden="true"/></span>
         </div>
       </Link>)}
     </div>
   </section>
   <section className="journal-future" aria-labelledby="future-title">
     <div className="future-icon"><ToolIcon name={future.icon} className="size-11"/></div>
     <div><h2 id="future-title">{future.title}</h2><p>{future.description}</p></div>
     <span className="future-status">Próximamente</span>
   </section>
 </>;
}
function About(){return <div className="max-w-2xl space-y-4"><h1 className="text-3xl font-bold">Acerca de Rolero</h1><p>Rolero te ayuda a descubrir los juegos de rol de mesa, incluso si nunca jugaste.</p><p>Encontrá guías breves y ejemplos interactivos, con D&D 5e (2014) como referencia para las reglas. Podés explorar a tu ritmo, gratis y sin registrarte.</p><Link className="text-brand underline" to="/">Explorá las herramientas</Link><section className="border-t border-border pt-4 text-sm text-muted space-y-2"><h2 className="font-semibold text-ink text-lg">Créditos visuales</h2><p>Ilustraciones originales de <a className="text-brand underline" href="https://gordyh.itch.io/public-domain-fantasy-art-pack">Gordy Higgins · Public Domain Fantasy Art Pack</a>, de dominio público. Selección en blanco y negro, recorte de márgenes y conversión a WebP para Rolero.</p><p>Iconos de <a className="text-brand underline" href="https://game-icons.net/">Game-icons.net</a>: <a className="text-brand underline" href="https://github.com/game-icons/icons/tree/master/lorc">Lorc</a> (compás, conversación, pergamino y capucha) y Delapouite (<a className="text-brand underline" href="https://game-icons.net/1x1/delapouite/dice-twenty-faces-twenty.html">d20</a>). Adaptados sin fondo y con color de la interfaz. Licencia <a className="text-brand underline" href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</p><p>Iconos de interfaz: <a className="text-brand underline" href="/licenses/lucide.txt">Lucide</a>. Fuentes: <a className="text-brand underline" href="/licenses/alegreya.txt">Alegreya</a> y <a className="text-brand underline" href="/licenses/source-sans-3.txt">Source Sans 3</a>.</p></section></div>}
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
  },[pathname,hash,key,state,navigationType]);return <div className="flex min-h-screen flex-col"><header className="journal-header"><nav aria-label="Navegación principal" className="journal-nav"><Link to="/" aria-label="Rolero, inicio" aria-current={pathname==="/"?"page":undefined} className="journal-wordmark">Rolero<span aria-hidden="true">.</span></Link><ToolMenu key={pathname}/></nav></header><main ref={main} tabIndex={-1} className="journal-main"><Routes><Route path="/" element={<Home/>}/><Route path="/acerca-de" element={<About/>}/><Route path="/herramientas/introduccion-al-rol" element={<IntroPage/>}/><Route path="/herramientas/como-funciona-una-partida" element={<PartidaPage/>}/><Route path="/herramientas/guia-de-dados" element={<DadosPage/>}/><Route path="/herramientas/conceptos-y-reglas" element={<RulesPage/>}/><Route path="*" element={<><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></>}/></Routes><ContinueLearning/></main><footer className="mt-auto border-t border-border bg-surface"><div className="journal-footer"><span>Rolero · Versión v{__APP_VERSION__}</span><Link className="underline underline-offset-2" to="/acerca-de">Créditos</Link><span title="Identificador único generado al compilar">Build {__BUILD_ID__} (UTC)</span></div></footer></div>}
