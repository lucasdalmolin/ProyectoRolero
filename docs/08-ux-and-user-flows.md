# UX y recorridos de usuario

**Estado:** etapa en curso; decisiones iniciales de catálogo y presentación aprobadas. El alcance funcional de las cinco herramientas fue aprobado en el punto de control 02.

## Principios aprobados
- Entrada gratuita desde navegador, sin cuenta ni instalación.
- Público principiante en Argentina; español rioplatense natural.
- Contenido breve, accesible y adaptable a dispositivos móviles.
- Herramientas con objetivos diferenciados y sin duplicación innecesaria.
- Exploración libre, sin un camino obligatorio. Los enlaces contextuales concretos se diseñarán en esta etapa.

## Decisiones de UX aprobadas — 2026-11-18
- Inspiración de Bárdica tanto en estética como en organización, con identidad propia para Rolero.
- Página inicial orientada a descubrir herramientas de forma directa, con introducción breve y sin recorrido obligatorio. Estructura exacta de la portada todavía por definir.
- **Catálogo agrupado por categorías desde el MVP**, para facilitar escalabilidad y evitar una lista indiscriminada.
- Agrupación inicial propuesta: **Aprendé a jugar** (Introducción al rol, Cómo funciona una partida, Guía de dados, Conceptos y reglas) y **Descubrí tu personaje** (Test Vocacional). Los nombres de categorías no son definitivos.
- Tarjetas simples con ícono, nombre y descripción corta; acceso claro a la herramienta.
- Íconos sencillos y con personalidad, potencialmente dibujados a mano por el creador. Pueden usarse íconos provisionales al principio.
- Estética sobria y minimalista: evitar decoraciones y animaciones excesivas; priorizar claridad, legibilidad y navegación.
- El esfuerzo principal de diseño y la personalidad más rica deben concentrarse **dentro de las herramientas**, sus interacciones y resultados.

- **Navegación principal aprobada:** únicamente **Inicio** y **Acerca de**. No hay sección separada «Herramientas»: el catálogo por categorías se muestra directamente en Inicio. El logo enlaza a Inicio y cada herramienta debe ofrecer regreso claro al catálogo.

- **Páginas independientes aprobadas:** cada herramienta se abre en su propia página desde una tarjeta del catálogo de Inicio. Comparten navegación y una forma clara de volver, pero cada una puede tener interacciones y presentación propias.

- **Aprendizaje progresivo e interactivo aprobado:** para las guías educativas, preferir secciones tipo acordeón, con títulos claros, texto breve y posibilidad de abrir, cerrar y saltear libremente.
- **Interacciones breves y significativas:** ejemplos de decisiones o demostraciones cuando faciliten la comprensión; no imponer un minijuego en cada sección.
- **Enlaces contextuales entre herramientas:** conectar conceptos relacionados (por ejemplo, la sección sobre dados en Introducción al rol con la Guía de dados), evitando repetir explicaciones extensas.
- **Motivación de diseño:** reducir la barrera de entrada causada por fuentes con exceso de texto, reglas y normas; permitir profundización gradual y a demanda.
- **Prototipo conceptual de Introducción al rol:** acordeón con «¿Qué es un juego de rol?», «¿Quiénes participan?», «¿Qué necesitás para jugar?», «¿Qué podés hacer en una partida?» y «¿Y los dados?». Títulos y contenidos sujetos a revisión.

- **Comportamiento de acordeones aprobado:** se pueden mantener varias secciones abiertas simultáneamente; cada sección se abre/cierra independientemente, sin cerrar las demás. Mantener títulos visibles y controles accesibles tanto en escritorio como en móvil.

- **Ambientación de ejemplos aprobada:** situaciones clásicas y reconocibles de fantasía medieval (guardias de castillo, tabernas, cofres de mazmorra, dragones, obstáculos de aventureros). Mantener ejemplos breves, interactivos y al servicio de un concepto, sin convertirlos en aventuras completas.

- **Estado inicial de los acordeones aprobado:** al ingresar a una guía educativa, la primera sección aparece abierta y las restantes cerradas. Luego cada persona puede abrir o cerrar cualquier sección de manera independiente, manteniendo varias abiertas simultáneamente.

- **«Cómo funciona una partida» — enfoque aprobado:** historia continua y breve, dividida en acordeones, siguiendo a un mismo personaje para facilitar la comprensión. Combinar observación de la partida con **una o dos decisiones interactivas** y consecuencias narrativas cortas que expliquen cómo responde el director de juego. Integrar las explicaciones sin bloques extensos de reglas; mantener libre el acceso a las secciones. Ejemplo posible: preparación, taberna, decisiones, tirada y cierre. El personaje es un recurso narrativo de la guía, no una mascota ni identidad oficial. Los detalles de la historia siguen pendientes.

- **«Guía de dados» — UX aprobada:** dado interactivo como protagonista; elegir d4, d6, d8, d10, d12, d20 o d100, ver una explicación breve de su uso y tirar para observar el resultado. Complementar con ejemplos cortos e interactivos de pruebas de habilidad, ataques frente a daño y curación; explicaciones progresivas tipo acordeón. Enfocar el uso en aprendizaje, no convertirlo en un tirador avanzado independiente. Diseño visual de dados pendiente.

- **«Conceptos y reglas básicas» — preferencia de UX:** organizar el aprendizaje por temas estructurados, no como diccionario plano. Propuesta inicial: «Tu personaje», «Cómo funcionan las tiradas», «Combate» y «Magia y descansos», con conceptos breves en acordeones. Los nombres y el detalle están pendientes de revisión; buscador no es prioridad inicial.
- **«Guía de dados» — prioridad de diseño baja por ahora:** conservar el enfoque interactivo simple aprobado, sin profundizar ni cerrar detalles visuales o funcionales hasta una revisión posterior.

- **«Test Vocacional del Aventurero» — flujo UX aprobado:** una pregunta por pantalla, barra de progreso, navegación Anterior/Siguiente, respuestas modificables, sin límite de tiempo ni puntuación visible durante el test; resultado explicado. Sugerencia tentativa de 8–12 preguntas, a definir al crear el contenido. El usuario y su compañera harán una revisión manual detallada del test; preguntas, puntuación, algoritmo y textos finales quedan pendientes de ese trabajo.

- **Pantalla de resultados del test — propuesta a evaluar:** clase principal con imagen y explicación de afinidad, historia breve sugerida y una clase alternativa; sin porcentajes de compatibilidad ficticios. Considerar enlaces de aprendizaje y repetir test. No aprobado aún el diseño concreto.

- **Resultado del test — decisión aprobada:** la historia de origen sugerida debe poder desplegarse a voluntad, en vez de ocupar espacio permanentemente. Criterio UX recomendado: clase principal y justificación visibles sin interacción; contenido narrativo opcional detrás de un desplegable con título descriptivo. Evitar acordeones para información imprescindible y clics repetitivos para completar una lectura; validar con pruebas de usuarios cuando haya prototipo.

## Recorridos del MVP a diseñar
1. Persona sin experiencia que visita Rolero por primera vez y quiere entender qué es el rol.
2. Persona que necesita saber qué ocurre en una partida y cómo prepararse.
3. Persona que quiere entender dados, tiradas y resultados mediante ejemplos.
4. Persona que consulta un concepto o regla y necesita identificar diferencias 2014/2024.
5. Persona que realiza el Test Vocacional y comprende su clase principal, alternativa, trasfondo e historia sugerida.
6. Persona que entra directamente a una herramienta y explora otras sin recorrido obligatorio.

## Aspectos por decidir
- Arquitectura de información, página inicial, acceso a herramientas y navegación contextual.
- Pantallas, pasos, progreso y salida/retoma del test sin cuenta.
- Cómo mostrar resultados y enlaces externos del test.
- Buscador y organización del glosario de reglas.
- Cómo mostrar notas de edición sin sobrecargar las explicaciones.
- Diseño responsive, accesibilidad y pruebas con principiantes.

## Fuera de los recorridos del MVP
La creación, edición, guardado y descarga de fichas de personajes pertenece a etapas posteriores; no diseñarla como si formara parte del MVP aprobado.

- **Criterio transversal de UX aprobado:** cada interacción debe aportar valor; evitar clics obligatorios para revelar información esencial y reservar desplegables para profundización opcional. Priorizar curiosidad y comprensión sobre cantidad de interacciones.
- **Proceso de decisión solicitado:** fundamentar futuras opiniones en evidencia, investigaciones o principios documentados cuando existan; distinguir evidencia, recomendación e hipótesis pendiente de validación.

- **Pantalla de resultados del Test Vocacional — acciones aprobadas:** «Conocer mi clase» como acción principal; «Compartir resultado» y «Repetir test» como acciones secundarias. Compartir interesa especialmente para facilitar que más personas descubran Rolero. Para MVP, propuesta simple de compartir clase obtenida y enlace a Rolero sin cuenta; formato exacto del mensaje y comportamiento técnico por definir. Imagen personalizada para redes queda como posible iteración posterior, no como requisito MVP.

- **Compartir resultado — MVP aprobado:** compartir un mensaje de texto sencillo con la clase obtenida y un enlace al test de Rolero, sin registro ni página pública personalizada de resultados. La redacción exacta y el mecanismo técnico (compartir nativo/copia) quedan para implementación; imágenes y enlaces a páginas individuales de resultados se posponen.

## Cierre de etapa inicial
- **2026-11-19:** se considera suficiente la definición de UX para pasar a decisiones técnicas y comenzar desarrollo incremental. Los detalles no resueltos se revisarán durante implementación y validación; este cierre no supone que todos los diseños o contenidos estén finalizados.

## Desafíos educativos — decisión aprobada (2026-11-24)
- Eliminar el marcado manual de lectura y su barra de progreso: no aportan un beneficio concreto.
- Mantener acordeones independientes y situaciones interactivas.
- Incorporar desafíos opcionales de 3 a 5 preguntas, accesibles sin completar la guía, con devolución inmediata, resultado y repetición. Sin tiempo límite ni bloqueo de contenido.
- Primera implementación: Introducción a los juegos de rol, cinco preguntas provisionales, componente reutilizable y datos separados. No incorporar XP ni insignias en el MVP.

## Revisión de experiencia introductoria — 2026-11-24
- Retirar el desafío educativo de la primera guía por decisión del responsable del proyecto; conservar el componente de quiz sin uso visible por ahora.
- Probar una miniaventura narrativa con decisiones encadenadas, consecuencias posteriores, finales alternativos, historial y reinicio libre, sin respuestas correctas obligatorias.
- Primera implementación provisional: La puerta de la vieja torre, tres decisiones por recorrido y dos finales. Datos narrativos separados del componente reutilizable. Pendiente de validación de UX y despliegue.

## Validación de miniaventura — 2026-11-27
- El responsable del proyecto aprueba la experiencia narrativa encadenada como dirección de la primera herramienta.
- Incorporado contador opcional de pasos: tres decisiones y desenlace (4 pasos). Pendiente de confirmar despliegue.
- Cerrar esta iteración funcional y avanzar a Cómo funciona una partida; contenido definitivo y validación final siguen pendientes.

## Cómo funciona una partida — concepto aprobado (2026-11-27)
- Simulación lineal de cuatro escenas con perspectivas intercambiables de jugador y DM, sin perder progreso.
- Objetivo: comprender que el DM también juega, improvisa y colabora; no formar directores de juego.
- Simulación como elemento principal, información complementaria antes/durante/después. Contenido provisional separado de la interfaz.
- Primera implementación subida; pendiente de validar despliegue y experiencia.

## Validación de segunda herramienta — 2026-11-27
- Primera versión funcional de Cómo funciona una partida aprobada por el responsable del proyecto tras probarla.
- Mantener el concepto de dos perspectivas; diferir la revisión minuciosa de pantallas y contenido hasta contar con las herramientas del MVP.
- Siguiente herramienta: Guía de dados.

## Guía de dados — 2026-11-27
- Tres módulos aprobados: conocer dados, interpretar y calcular tiradas, experimentar con ventaja/desventaja.
- No mostrar probabilidades de éxito al principiante.
- Calculador con entrada de expresión y selectores sincronizados, resultados individuales y total. Primera versión limitada a 1–20 dados del mismo tipo y modificador entero opcional.
- Primera implementación subida, pendiente de validación de despliegue y UX. Selector textual de dados; iconografía pendiente.

## Reorganización de Guía de dados
- Sustituir tirador individual por ejemplo de Destreza, competencia y Pericia del pícaro; conectar con calculador.
- Referencia de dados desplegable; añadir ejemplo de ataque y daño, incluidos críticos. Mantener ventaja/desventaja sin probabilidades.
- Reservar calculador completo de características y competencias para Conceptos y reglas básicas, con lógica reutilizable.
- Cambios implementados; pendiente de validación.

## 2026-12-03 — Consolidación de navegación
- Conceptos y reglas básicas: simuladores validados por el usuario.
- Recorrido opcional de cuatro herramientas desde inicio, catálogo independiente y enlaces de continuación.
- Menú desplegable responsive, sin progreso persistente ni lecciones obligatorias.
- Test vocacional reservado para el final. Diseño de navegación pendiente de validación visual del usuario.

## Auditoría 01 — Inicio y navegación (2026-12-03)
Aprobada por el responsable del proyecto e implementada en la rama de desarrollo. Encabezado orientado a principiantes, gratuidad y ausencia de registro explícitas, descripciones centradas en beneficios, tarjetas disponibles completamente enlazadas, recomendación única de inicio, cierre del menú con Escape, desplazamiento al inicio y foco en contenido principal al cambiar de ruta, ampliación de Acerca de. Iconografía definitiva pospuesta. Pendientes: compilación, despliegue, pruebas responsive y con principiantes. Principio transversal: información acotada, interactiva e intuitiva; cada interacción debe aportar valor educativo. Próxima auditoría: Introducción a los juegos de rol.

## Auditoría 02 — Introducción al rol
Aprobada e implementada: textos breves revisados, DM colaborativo, acceso sin materiales especiales, enlace contextual a dados, libertad de acción explícita, consecuencia inmediata, corrección de llave sin uso, alternativa de avanzar rápido y cierre educativo. Se conserva la estructura de cinco acordeones y tres decisiones. Equilibrio narrativo, compilación, despliegue y pruebas con principiantes pendientes de validación.

## Auditoría 03 — Cómo funciona una partida (2026-12-14)
Cambios aprobados e implementados: diálogos separados, perspectivas simplificadas, ejemplo 14+3 contra dificultad 15, eliminación de instrucciones repetidas, revisión de momentos de partida y enlace contextual a dados. Pendiente validar ruta, compilación, despliegue y pruebas con principiantes.

## Auditoría 04 — Guía de dados (2026-12-15)
Ocho cambios aprobados e implementados: acordeones independientes con primera sección abierta, primera tirada simplificada, iconos esquemáticos, competencia binaria sin Pericia, ataque y daño en etapas, contexto de ventaja/desventaja, calculador al final con apertura contextual y referencia a características corregida. Se mantienen las reglas 2014 y las capacidades del calculador. Pendiente verificar compilación, despliegue, navegación y pruebas móviles.


## Auditoría 05 — Conceptos y reglas básicas (2026-12-23)
Se implementan los nueve cambios aprobados el 15/12 en la rama de desarrollo: navegación en cuatro categorías con nombres breves; ejemplo de una druida para relacionar clase, subclase, especie y trasfondo; explorador de características y situaciones conservado; tiradas según su propósito con enlace a Guía de dados; pícaro de nivel 2 fijo con movimiento repartible, acción adicional por Acción Astuta y reacción condicionada a un evento; mago de nivel 2 con espacios visibles, truco sin consumo y descansos; acordeones sobre ronda/turno, 0 PG, dados de golpe, descansos y conjuros preparados/conocidos; nota de diferencias entre ediciones con 2014 como base.

Límites: no se simulan Recuperación Arcana (se explica), dados de golpe gastados, ataques ni objetivos. Nube de niebla dura hasta una hora; concluye al realizar un descanso corto o largo. No se introduce buscador, selector de edición, calculador de personaje adicional ni porcentajes. El antiguo CharacterSimulator queda para revisión técnica posterior. Test Vocacional fuera de esta auditoría. Fuentes: [reglas 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014), [cambios 2024](https://www.dndbeyond.com/posts/1810-updates-in-the-players-handbook-2024).

Validación local (2026-12-23): `npm ci` con lockfile y `npm run build` correctos. Prueba de la compilación con Chromium a 360 px: sin desbordamiento horizontal ni errores de página. Se verificaron los siguientes flujos: navegación y explorador a 360 px y con teclado; movimiento antes/después de una acción, reacción solo tras el disparador y reinicio siguiente turno; truco con 0 espacios, concentración conservada con truco/Proyectil mágico, descanso corto sin restauración simulada, largo a 3/3 y fin de niebla. Pendiente: confirmar CI y despliegue del commit de la auditoría y validación con principiantes; no confundir con el anterior. Próxima auditoría: coherencia general (06).

## Auditoría 06 — Coherencia general (2026-12-28)
Se continúa con las ocho propuestas de la revisión de coherencia, sin modificar el alcance ni el diseño visual definitivo:
1. `ToolPage` unifica regreso, encabezados, objetivo, edición y contenedor.
2. Enlaces contextuales directos mediante fragmentos estables; abren el acordeón o seleccionan la categoría de reglas adecuada y sitúan el foco. Se conservan las rutas originales y la navegación libre.
3. Guía editorial transversal (`10-editorial-guide.md`), voseo y términos definidos al aparecer.
4. Cada herramienta conserva su propósito; se eliminan repeticiones extensas sin quitar el contexto imprescindible de las entradas independientes.
5. Se recuperan ejemplos conocidos (puerta, mercader, Lía) sin un recorrido narrativo obligatorio.
6. Se aclaran d20, puntuación/modificador, CD y CA, excepciones de 1/20 natural en ataques, salvación de ejemplo y concentración. El calculador incorpora un ejemplo de curación 1d8 + 3 de 2014, con resultado interpretado y límite de PG máximos; editar la expresión vuelve al cálculo genérico.
7. Acordeones nativos compartidos e independientes (primera sección abierta cuando procede); foco en escenas de miniaventura tras elegir o reiniciar, reinicio de perspectiva en el ejemplo de partida. Los simuladores y el indicador de pasos conservan su lógica.
8. Recomendaciones al pie con preguntas y destino explícito, sin curso obligatorio ni indicadores globales de completitud.

Versión funcional 0.1.1. Sin cambios en test vocacional, backend, almacenamiento, identidad visual o alcance de las reglas. El buscador se mantiene pospuesto. Las notas anteriores son históricas; esta entrada y la guía editorial describen los criterios vigentes.

Validación local (2026-12-28): instalación desde lockfile con `npm ci` y compilación `npm run build` correctas. Pruebas automatizadas sobre el build con Chromium headless a 360 y 1280 px: navegación desde menú, acordeones independientes y teclado, enlaces profundos con apertura y foco, selección de categorías y regreso del navegador, ejemplo de curación (resultado controlado 8 PG), retorno a cálculo genérico, 1 y 20 natural en ataque (daño crítico), movimiento y reacción de combate, recursos de magia y descanso largo, final y reinicio de miniaventura y perspectivas de partida. Sin errores de consola ni desbordamiento horizontal en las entradas comprobadas. El entorno de prueba del navegador se instaló aparte, sin dependencias nuevas en Rolero. Pendiente confirmar la ejecución de CI y el despliegue de Vercel, revisión de usuario y validación con principiantes.
