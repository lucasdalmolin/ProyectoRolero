# Roadmap

El roadmap es incremental. Las etapas no equivalen a fechas comprometidas. El orden siguiente refleja la secuencia de planificación acordada; el orden de implementación puede ajustarse al validar riesgos.

| Etapa | Objetivo | Estado |
|---|---|---|
| 1. Visión del producto | Identidad, público y principios | Completada |
| 2. Inventario y alcance del MVP | Delimitar y aprobar las cinco funcionalidades | **Completada — punto de control 02** |
| 3. UX y recorridos de usuario | Navegación, flujos de principiantes, estados y prototipos | **Completada para iniciar desarrollo; iterativa** |
| 4. Dominio y contenido | Entidades, contenido, motor del test, ediciones y licencias | En curso — revisión definitiva pendiente |
| 5. Arquitectura técnica | Módulos, persistencia, stack y despliegue | Base implementada — consolidación pendiente |
| 6. Diseño e implementación | Desarrollo incremental de las cinco herramientas | En curso — cuatro herramientas implementadas; test pendiente |
| 7. Validación y lanzamiento | Pruebas con principiantes, accesibilidad, revisión y publicación | Pendiente |

## Propuesta de incrementos de implementación (no aprobada como cronograma)
1. Base de navegación y componentes compartidos.
2. Introducción al rol y Cómo funciona una partida.
3. Guía de dados y Conceptos y reglas básicas.
4. Test Vocacional: prototipo de afinidades, cuestionario y resultados.
5. Integración, pruebas y publicación.

Un prototipo temprano del motor del test podría reducir riesgo sin alterar el alcance aprobado.

## 2026-12-03 — Plan de consolidación
- Pulido funcional: inicio sin catálogo duplicado ni eslogan anterior, menú hamburguesa de ancho completo (implementado, pendiente de validación), indicador reutilizable de pasos, reorganización pedagógica de dados y revisión del simulador de personaje.
- Revisión de contenido educativo.
- Identidad visual: marca, tipografía, paleta, iconografía, ilustraciones y componentes.
- Consolidación técnica: accesibilidad, rendimiento, pruebas, responsive, SEO y licencias.
- Línea paralela de diseño del test vocacional con colaboración psicopedagógica: perfiles de las 12 clases, preguntas, ponderaciones y validación. Integración al final, sin bloquear el resto. Plan propuesto pendiente de confirmación.


## 2026-12-23 — Auditorías funcionales
- Auditorías 01–04 implementadas en la rama de desarrollo.
- Auditoría 05: nueve cambios aprobados el 15/12, implementados según `08-ux-and-user-flows.md`. Compilación local y comprobaciones a 360 px correctas; CI, despliegue y experiencia con principiantes pendientes.
- Siguiente: auditoría 06 de coherencia general; identidad visual después. El Test Vocacional sigue al final y su diseño de preguntas/ponderaciones permanece separado.

## 2026-12-28 — Auditoría 06 de coherencia general
- Implementación de los ocho cambios de coherencia en la rama de desarrollo; versión 0.1.1. Ver detalle en `08-ux-and-user-flows.md` y criterios editoriales en `10-editorial-guide.md`.
- Cierre de auditorías funcionales sujeto a validar esta iteración. Próxima etapa: revisión de contenidos, identidad visual, consolidación técnica y pruebas con principiantes; el Test Vocacional se mantiene en una línea paralela de diseño con integración al final.
- Sin nueva funcionalidad independiente, buscador, selector de edición, recorrido obligatorio ni backend.

## 2026-12-28 — Inicio de identidad visual
- Lucas elige diario de aventurero como dirección inicial; alternativa futura, fantasía editorial contemporánea. Preparación técnica y paleta provisional en rama independiente `feature/identidad-visual` (v0.1.2).
- Tokens de Tailwind, fuentes locales, iconografía selectiva y créditos. La identidad definitiva la define el responsable con asistencia técnica; no se cierra el diseño de pantallas ni se retrasa el trabajo paralelo del Test Vocacional.
- Guía de edición: `11-visual-foundation.md`. La revisión definitiva de contenidos se mantiene pendiente, no bloquea la experimentación visual.

## 2026-12-28 — Prototipo de diario ilustrado
- Propuesta visual v0.1.3: referencia editorial en la organización de Cairn (sin copiar su sitio ni recursos), conservando paleta y fuentes de Rolero.
- Ilustraciones de dominio público de Gordy Higgins, optimizadas localmente; preferencia explícita por obra de artistas humanos.
- Portada y catálogo ilustrados, navegación desktop y hamburguesa mobile; encabezado editorial común e índices laterales en las guías con secciones largas.
- Sin cambios en la lógica, el alcance ni el contenido educativo de los simuladores. El test sigue pendiente.
- Próximo: revisar el prototipo con Lucas y ajustar a su criterio antes de consolidar los estilos.

## 2026-12-28 — Refinamiento de navegación y créditos (v0.1.4)
- Menú lateral común a todos los tamaños, inspirado en la sencillez de Quest con identidad editorial propia; se conservan los índices y la paleta.
- Imagen de dados poliédricos de dominio público (OpenClipart/FreeSVG, publicada en 2021), en tinta negra, sin generación de imágenes.
- Página independiente `/recursos` con agradecimientos, fuentes, enlaces y licencias; accesible desde menú, pie y Acerca de.
- Se mantiene el alcance y los simuladores del MVP; revisión artística y revisión definitiva de contenido pendientes.

## 2026-12-28 — Portada compacta y coherencia ilustrada (v0.1.5)
- Inicio: cuatro capítulos ilustrados en escritorio, dos columnas en móvil (una en anchos muy pequeños), descripciones breves y menor repetición de acciones.
- Test pendiente ilustrado con obra de Gordy Higgins; Bárdica como inspiración original en agradecimientos.
- Próxima propuesta, a validar con Lucas: revisar cada herramienta empezando por Introducción, reducir texto repetido y convertir explicaciones en ejemplos visuales pertinentes sin aumentar pasos obligatorios. No se modifica la lógica de simuladores ni se implementa el test.
