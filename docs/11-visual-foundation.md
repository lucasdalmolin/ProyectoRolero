# Base de identidad visual — Diario del aventurero

**Estado:** dirección inicial elegida por Lucas (2026-12-28), no diseño definitivo.
**Rama:** `feature/identidad-visual` (base: auditoría 06, commit `85f0760`).
**Versión de prueba:** 0.1.5 (portada ilustrada compacta).

Rolero mantiene su estructura y lógica. La intención es que el responsable pueda definir, probar y modificar la estética sin reescribir simuladores. Alternativa futura: fantasía editorial contemporánea.

## Dónde empezar

| Archivo | Qué controlar |
|---|---|
| `src/styles/theme.css` | Paleta semántica, bordes, fuentes y radios. |
| `src/styles/index.css` | Reglas base, encabezados, fondo y foco de teclado. |
| `src/main.tsx` | Importación de las fuentes locales; no hay petición a Google Fonts. |
| `src/app/App.tsx` | Encabezado, navegación, catálogo de Inicio, pie y créditos. |
| `src/components/ui/ToolPage.tsx` | Estructura compartida de las herramientas. |
| `src/components/ui/Accordion.tsx` | Acordeones. |
| `src/components/ui/StepProgress.tsx` | Progreso visual de experiencias. |
| `src/components/ui/ToolIcon.tsx` | Iconos temáticos recoloreables. |
| `src/data/tools.ts` | Relación herramienta–icono. |
| `src/assets/icons/` | Cinco SVG temáticos locales, reemplazables. |

## Dependencias
- Tailwind CSS v4 (existente).
- Lucide React: navegación y controles de interfaz.
- Fontsource Variable: Alegreya (encabezados) y Source Sans 3 (texto).
- Game-icons.net: cinco archivos SVG locales; no se instala toda su colección.
- No se añade RPGUI ni una biblioteca de componentes visuales.

## Variables de tema

| Token | Uso |
|---|---|
| `page` | Papel de fondo. |
| `surface`, `surface-soft`, `surface-hover` | Tarjetas, campos y fondos secundarios. |
| `ink`, `ink-soft`, `muted` | Texto principal y secundario. |
| `border`, `border-strong` | Bordes decorativos y de controles. |
| `brand`, `brand-hover`, `on-brand` | Verde oliva, botones, enlaces y foco. |
| `brand-soft`, `brand-ink`, `brand-soft-hover` | Selección y devoluciones. |
| `accent`, `accent-soft`, `accent-border` | Marrón, iconografía y detalles de pergamino. |

Ejemplo:
```tsx
<section className="rounded-xl border border-border bg-surface p-4">
  <h2 className="font-heading text-xl text-ink">Tu aventura</h2>
  <p className="text-muted">Elegí qué hacer.</p>
  <button className="rounded-lg bg-brand px-4 py-3 text-on-brand">
    Continuar
  </button>
</section>
```

Los tokens se definen con `@theme` de Tailwind v4, por lo que las utilidades se generan automáticamente. Para experimentar con el estilo editorial, cambiar valores en `theme.css`, manteniendo los nombres semánticos y comprobando contraste. No se agrega selector de temas por ahora.

### Flujo local
Desde un clon actualizado de GitHub:
```bash
git fetch origin
git switch --track origin/feature/identidad-visual
npm ci
npm run dev
```
Si la rama ya existe localmente, usar `git switch feature/identidad-visual`. Antes de publicar, ejecutar `npm run build`.

## Recursos visuales y licencias
SVG de Game-icons.net, bajo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Se quitó el fondo sólido y cambió el relleno para permitir recolorear con CSS. No se reproduce ningún arte oficial de D&D.

| Archivo | Autor y fuente |
|---|---|
| compass.svg | [Lorc – Compass](https://game-icons.net/1x1/lorc/compass.html) |
| conversation.svg | [Lorc – Conversation](https://game-icons.net/1x1/lorc/conversation.html) |
| d20.svg | [Delapouite – Dice twenty faces twenty](https://game-icons.net/1x1/delapouite/dice-twenty-faces-twenty.html) |
| scroll.svg | [Lorc – Scroll unfurled](https://game-icons.net/1x1/lorc/scroll-unfurled.html) |
| hood.svg | [Lorc – Hood](https://github.com/game-icons/icons/blob/master/lorc/hood.svg) |

Se mantienen créditos visibles en Acerca de Rolero. Licencias de Lucide y las dos fuentes se distribuyen en `public/licenses/`.

## Límites de esta iteración
No se definen logo, ilustraciones finales, texturas, animaciones, composición definitiva, modo oscuro ni selector de temas. El usuario puede tomar la dirección artística sin alterar la lógica. El Test Vocacional permanece pendiente.

Referencias: [Tailwind v4 — theme](https://tailwindcss.com/docs/theme), [Lucide React](https://lucide.dev/guide/react), [Fontsource](https://fontsource.org/), [Game-icons](https://game-icons.net/about.html).

## Validación inicial (2026-12-28)
- `npm ci` y `npm run build` correctos desde el lockfile actualizado.
- Chromium headless a 360 y 1280 px: colores de tema, carga real de ambas fuentes, cinco iconos con máscara local, menú, acordeones con teclado, miniaventura, perspectiva de partida, cálculo de curación, movimiento, magia y descanso, vista de créditos y acceso a archivos de licencia. Sin errores de consola ni desbordamientos horizontales en las entradas y flujos comprobados.
- Revisión visual de Inicio en ambos anchos; ajuste de foco del contenido principal y tamaño de tarjetas en móvil. Se mantiene el foco visible de controles interactivos.
- Contraste calculado para pares principales: tinta sobre papel 11.87:1, texto secundario sobre papel 5.54:1, texto sobre botón principal 8.92:1. No equivale a auditoría integral de accesibilidad.
- Pendientes: validación artística por Lucas, confirmación de CI/preview y pruebas con usuarios. Sin fusión a producción.

## Prototipo editorial ilustrado (v0.1.3)

Referencia de organización: [Cairn](https://cairnrpg.com/), por su jerarquía editorial, acceso directo por tema y ayudas de navegación. Composición propia de Rolero: papel cálido, tinta y oliva, sin reproducir el diseño ni los recursos del sitio de referencia.

- Portada con llamada a explorar y catálogo en dos columnas en escritorio, una en móvil. Test Vocacional visible como pendiente, no como enlace activo.
- Navegación horizontal a partir de 960 px y hamburguesa debajo de ese ancho; índice lateral de secciones en Introducción, Partida y Dados en escritorio, con enlaces a contenido existente. Reglas conserva su navegación por categorías, sin duplicarla.
- La paleta permanece intacta en `theme.css`. La composición vive en `src/styles/journal.css`, las ilustraciones en `src/assets/illustrations/` y su asociación con herramientas en `src/components/ui/JournalArt.tsx`.
- No hay logo definitivo, ilustraciones por escena, texturas, cambios de reglas ni nuevas mecánicas.

### Ilustraciones

[Gordy Higgins — Public Domain Fantasy Art Pack](https://gordyh.itch.io/public-domain-fantasy-art-pack). El autor declara dominio público y ausencia de IA generativa. Los archivos proceden directamente de los ZIP originales del 11/06/2024 y 25/07/2024; no se incorpora material generado ni arte de Cairn. Se conservan dibujos monocromos y se implementa integración con el color de papel mediante CSS (multiply), recorte de márgenes, reducción de resolución y conversión a WebP. Créditos voluntarios en Acerca de.

| Recurso local | Archivo original | Uso |
|---|---|---|
| campfire.webp | Fighter_BW.png | Portada |
| expedition.webp | EnteringTheCave_BW.png | Introducción |
| party.webp | ShieldAttack_BW.png | Partida |
| magic.webp | MagicUser_BW.png | Reglas |

Dados mantiene el icono d20 y el test el de capucha. Las imágenes son decorativas: el texto contiguo comunica el propósito, por eso tienen alt vacío.

Validación: compilación local correcta; Chromium a 360 y 1280 px, navegación, apertura por índice, acordeones con teclado, miniaventura y reinicio, perspectivas, calculador, combate/magia, créditos, carga de ilustraciones y ausencia de errores de consola o desbordamiento horizontal en las rutas y flujos verificados. Pendiente: evaluación estética por Lucas y pruebas integrales de accesibilidad con usuarios.

## Refinamiento del diario ilustrado (v0.1.4)

- [Quest](https://www.adventure.game/) como referencia de simplicidad: un menú lateral desde la izquierda para todos los tamaños, con agrupaciones claras y sin replicar su interfaz. Rolero conserva su papel cálido, tipografía y verde oliva, junto a los índices de guía de v0.1.3.
- Menú modal nativo `dialog` con foco inicial, ciclo de Tab, Escape, cierre mediante botón o fondo, foco devuelto al disparador y marca de ruta activa.
- [Dicedrawn](https://freesvg.org/dicedrawn), distribuido por FreeSVG/OpenClipart (ID 100378, publicado el 05/01/2021), dominio público CC0. No se identifica al artista individual en la ficha. Se seleccionaron cuatro dibujos de los siete (d4, d6, d12, d20), se recortaron y reordenaron, y se convirtieron a WebP transparente en `src/assets/illustrations/dice.webp`. No se generó ninguna imagen con IA. El icono d20 original se conserva en el repositorio.
- `src/features/resources/ResourcesPage.tsx`: página `/recursos`, accesible desde el menú, pie y Acerca de, con ilustraciones/atribuciones, licencias, tipografías, inspiración y fuentes de consulta iniciales. Distingue recursos efectivamente usados de referencias de diseño. Las licencias locales se mantienen bajo `public/licenses/`.
- Validación: build correcto; Chromium 360/1280 px, carga de cinco ilustraciones de Inicio, menú modal y relación con ruta, Tab/Escape/botón/fondo, enlaces a recursos y créditos, los cuatro simuladores, fuentes locales y licencias. Revisión visual de Inicio y menú en ambos anchos, sin errores de consola ni desbordamientos en los flujos comprobados. Las fuentes educativas aún requieren revisión definitiva.

## Portada compacta y coherencia ilustrada (v0.1.5)

- Portada con cuatro capítulos ilustrados, imágenes de mayor protagonismo, títulos y propósito breve. En móvil se muestran dos columnas salvo anchos muy pequeños. El panel del Test Vocacional se mantiene no interactivo y señala su estado pendiente.
- Nueva ilustración `adventurer.webp`: archivo original `Elf_BW.png` del mismo pack de Gordy Higgins, dominio público, recortado y optimizado a WebP; no generado con IA.
- [Bárdica](https://bardica.ar/) reconocida como inspiración original en `/recursos`. No se incorpora contenido ni activos de su sitio.
- La continuación al pie de las herramientas elimina descripciones repetitivas. El contenido educativo y la lógica de las cuatro herramientas permanecen intactos.
- Próxima propuesta editorial: encabezados descriptivos, explicaciones cortas, agrupación visual de ejemplos y coherencia entre texto e imagen, evitando ornamentos que distraigan o aumentar las interacciones obligatorias. Referencias: [Nielsen Norman Group, Layer-Cake Pattern](https://www.nngroup.com/articles/layer-cake-pattern-scanning/); principios de coherencia y señalización de Mayer y Fiorella, *The Cambridge Handbook of Multimedia Learning*. Evaluar con principiantes antes de consolidar el diseño.
- Validación: compilación local correcta; se revisó visualmente Inicio a 360/1280 px. Pendiente de valoración artística por Lucas y revisión editorial de herramientas.
