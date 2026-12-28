# Base de identidad visual — Diario del aventurero

**Estado:** dirección inicial elegida por Lucas (2026-12-28), no diseño definitivo.
**Rama:** `feature/identidad-visual` (base: auditoría 06, commit `85f0760`).
**Versión de prueba:** 0.1.2.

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
