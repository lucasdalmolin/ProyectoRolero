import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { ChapterArt, JournalArt } from "../components/ui/JournalArt";
import { ToolIcon } from "../components/ui/ToolIcon";
import { RulesPage } from "../features/reglas/RulesPage";
import { DadosPage } from "../features/dados/DadosPage";
import { PartidaPage } from "../features/partida/PartidaPage";
import { ResourcesPage } from "../features/resources/ResourcesPage";
import { IntroPage } from "../features/intro-rol/IntroPage";
import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigationType } from "react-router";
import { tools } from "../data/tools";
const learning = tools.filter(t=>t.category==="Aprendé a jugar" && t.available);
function ToolMenu(){
 const [open,setOpen]=useState(false);
 const {pathname}=useLocation();
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const close=()=>dialog.current?.close();
 const openMenu=()=>{
   dialog.current?.showModal();
   setOpen(true);
 };
 const current=(path:string)=>pathname===path?"page" as const:undefined;
 return <>
   <button ref={trigger} type="button" aria-label="Abrir menú" aria-expanded={open} aria-haspopup="dialog" aria-controls="tool-menu" className="journal-menu-trigger" onClick={openMenu}>
     <Menu size={24} aria-hidden="true"/><span>Menú</span>
   </button>
   <dialog ref={dialog} id="tool-menu" aria-label="Menú de Rolero" className="site-drawer"
     onClose={()=>{setOpen(false);trigger.current?.focus()}}
     onKeyDown={e=>{
       if(e.key!=="Tab")return;
       const focusable=e.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
       const first=focusable[0], last=focusable[focusable.length-1];
       if(e.shiftKey && document.activeElement===first){e.preventDefault();last?.focus()}
       else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first?.focus()}
     }}
     onClick={e=>{if(e.target===e.currentTarget)close()}}>
     <div className="drawer-content">
       <div className="drawer-header">
         <span className="journal-wordmark" aria-hidden="true">Rolero<span>.</span></span>
         <button type="button" aria-label="Cerrar menú" onClick={close} className="drawer-close" autoFocus><X size={24} aria-hidden="true"/></button>
       </div>
       <nav aria-label="Secciones de Rolero" className="drawer-navigation">
         <Link to="/" onClick={close} aria-current={current("/")}>Inicio</Link>
         <div className="drawer-group">
           <h2>Aprendé a jugar</h2>
           {learning.map(t=><Link key={t.slug} to={"/herramientas/"+t.slug} aria-current={current("/herramientas/"+t.slug)} onClick={close}>{t.title}</Link>)}
         </div>
         <div className="drawer-group">
           <h2>El proyecto</h2>
           <Link to="/acerca-de" onClick={close} aria-current={current("/acerca-de")}>Acerca de Rolero</Link>
           <Link to="/recursos" onClick={close} aria-current={current("/recursos")}>Recursos y agradecimientos</Link>
         </div>
       </nav>
     </div>
   </dialog>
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
function About(){return <div className="max-w-2xl space-y-4"><h1 className="text-3xl font-bold">Acerca de Rolero</h1><p>Rolero te ayuda a descubrir los juegos de rol de mesa, incluso si nunca jugaste.</p><p>Encontrá guías breves y ejemplos interactivos, con D&D 5e (2014) como referencia para las reglas. Podés explorar a tu ritmo, gratis y sin registrarte.</p><Link className="text-brand underline block" to="/">Explorá las herramientas</Link><Link className="text-brand underline block" to="/recursos">Recursos y agradecimientos</Link></div>}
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
  },[pathname,hash,key,state,navigationType]);return <div className="flex min-h-screen flex-col"><header className="journal-header"><nav aria-label="Navegación principal" className="journal-nav"><ToolMenu key={pathname}/><Link to="/" aria-label="Rolero, inicio" aria-current={pathname==="/"?"page":undefined} className="journal-wordmark">Rolero<span aria-hidden="true">.</span></Link></nav></header><main ref={main} tabIndex={-1} className="journal-main"><Routes><Route path="/" element={<Home/>}/><Route path="/acerca-de" element={<About/>}/><Route path="/recursos" element={<ResourcesPage/>}/><Route path="/herramientas/introduccion-al-rol" element={<IntroPage/>}/><Route path="/herramientas/como-funciona-una-partida" element={<PartidaPage/>}/><Route path="/herramientas/guia-de-dados" element={<DadosPage/>}/><Route path="/herramientas/conceptos-y-reglas" element={<RulesPage/>}/><Route path="*" element={<><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></>}/></Routes><ContinueLearning/></main><footer className="mt-auto border-t border-border bg-surface"><div className="journal-footer"><span>Rolero · Versión v{__APP_VERSION__}</span><Link className="underline underline-offset-2" to="/recursos">Recursos y agradecimientos</Link><span title="Identificador único generado al compilar">Build {__BUILD_ID__} (UTC)</span></div></footer></div>}
