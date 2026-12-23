# Roadmap

El roadmap es incremental. Las etapas no equivalen a fechas comprometidas. El orden siguiente refleja la secuencia de planificación acordada; el orden de implementación puede ajustarse al validar riesgos.

| Etapa | Objetivo | Estado |
|---|---|---|
| 1. Visión del producto | Identidad, público y principios | Completada |
| 2. Inventario y alcance del MVP | Delimitar y aprobar las cinco funcionalidades | **Completada — punto de control 02** |
| 3. UX y recorridos de usuario | Navegación, flujos de principiantes, estados y prototipos | **Completada para iniciar desarrollo; iterativa** |
| 4. Dominio y contenido | Entidades, contenido, motor del test, ediciones y licencias | Pendiente |
| 5. Arquitectura técnica | Módulos, persistencia, stack y despliegue | **En curso** |
| 6. Diseño e implementación | Desarrollo incremental de las cinco herramientas | Pendiente |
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
