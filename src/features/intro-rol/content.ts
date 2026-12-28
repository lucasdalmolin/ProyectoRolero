export type GuideSection = { id: string; title: string; paragraphs: string[]; link?: { to: string; label: string } };
export const introSections: GuideSection[] = [
  { id: "que-es", title: "¿Qué es un juego de rol?", paragraphs: ["En un juego de rol, los participantes interpretan personajes y participan en una historia que se construye entre todos.", "No hay un guion que debas seguir: vos decidís qué intenta hacer tu personaje. Por ejemplo, ante una puerta misteriosa podés abrirla, investigar o seguir tu camino."] },
  { id: "participantes", title: "¿Quiénes participan?", paragraphs: ["Los jugadores deciden qué hacen sus personajes. El director de juego, llamado DM en D&D, describe el mundo, interpreta a sus habitantes y presenta desafíos. Todos colaboran para construir la historia."] },
  { id: "necesitas", title: "¿Qué necesitás para jugar?", paragraphs: ["Un grupo, ganas de imaginar y unas reglas compartidas. Según el juego, también pueden servir dados y hojas de personaje. No necesitás comprar materiales especiales para probar tu primera partida."] },
  { id: "acciones", title: "¿Qué podés hacer en una partida?", paragraphs: ["Podés explorar, investigar, conversar, negociar, ayudar o combatir. A menudo hay varias formas de resolver una misma situación."] },
  { id: "dados", title: "¿Cuándo se usan dados?", paragraphs: ["En muchos juegos, los dados ayudan a resolver acciones cuyo resultado es incierto. No hace falta tirar por cada decisión."], link: { to: "/herramientas/guia-de-dados#primera-tirada", label: "Conocé la Guía de dados" } },
];
export const doorChoices = [
  { id: "knock", label: "Golpear la puerta", result: "Escuchás pasos del otro lado. Una voz pregunta: «¿Quién anda ahí?». Ahora podés responder o intentar otra cosa." },
  { id: "listen", label: "Escuchar primero", result: "Oís una conversación apagada detrás de la puerta. Quien dirige podría darte más pistas o pedir una tirada si es difícil escuchar." },
  { id: "force", label: "Intentar abrirla por la fuerza", result: "La puerta parece resistente. Quien dirige podría pedir una tirada para averiguar si conseguís abrirla y qué consecuencias tiene." },
] as const;
