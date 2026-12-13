# ADR-0007: Estilos con Tailwind CSS

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** Pedro (pendiente de comentar con Alvaro y Xosed)
- **Relacionado con:** restricciones del enunciado ("se permiten librerías de estilos") · ADR-0006 (matiza el `.css` por componente) · ADR-0005 (el CSS lo genera la IA)

## Contexto
Somos tres escribiendo componentes en paralelo y queremos que la librería tenga un aspecto uniforme sin tener que inventar y mantener un sistema propio de clases y variables CSS. El enunciado permite librerías de estilos, siempre que los ≥ 10 componentes sean nuestros. El diseño no puntúa, así que buscamos lo más rápido de aplicar y de explicar.

## Decisión
Usamos **Tailwind CSS 4** con su plugin oficial de Vite:
- Paquetes `tailwindcss` y `@tailwindcss/vite`; el plugin se añade en `vite.config.js` (`plugins: [react(), tailwindcss()]`). No hace falta `tailwind.config.js` ni PostCSS: la v4 se configura desde el CSS.
- `src/index.css` empieza con `@import "tailwindcss";`. Los colores y fuentes propios de la marca, si los añadimos, van en un bloque `@theme { … }` de ese mismo archivo, y así generan sus clases (`--color-papel` → `bg-papel`, `text-papel`).
- Los estilos se escriben como **clases en el JSX**: `<h1 className="text-3xl font-bold">`.
- El `.css` propio de cada componente (ADR-0006) pasa a ser **opcional**: solo si algo no se puede hacer cómodamente con clases (una animación, un estilo muy específico).
- **Regla importante**: Tailwind 4 mete sus clases en capas CSS (`@layer`), y cualquier regla escrita fuera de una capa les gana. Por eso los estilos globales propios van dentro de `@layer base { … }` y no sueltos. Por esta razón se quitaron los estilos de la plantilla de Vite de `index.css`: su `h1 { font-size: … }` anulaba `text-3xl` (comprobado: 36 px en vez de 30 px).

## Alternativas consideradas
- **CSS propio por componente con variables globales** (lo previsto en ADR-0006): más control, pero hay que inventar nombres de clases y repetir mucho CSS; con tres personas cuesta más que quede uniforme.
- **Bootstrap / React-Bootstrap o MUI**: traen componentes ya hechos (tarjetas, botones, barras), lo que tienta a usarlos en vez de escribir los nuestros, y la rúbrica pide ≥ 10 componentes propios. Tailwind solo aporta clases, los componentes siguen siendo nuestros.
- **CSS Modules**: evitan choques de nombres, pero tienen el mismo coste de escribir todo el CSS a mano.

## Consecuencias
- Cada uno estiliza su parte sin tocar archivos CSS de otros, y todos usamos la misma escala de colores, tamaños y espacios.
- El JSX se llena de clases; si un bloque se repite mucho, se saca a un componente propio (que además suma para el criterio 1).
- Al no haber estilos globales, el navegador arranca con el *preflight* de Tailwind (quita márgenes y estilos por defecto de títulos, listas y botones): los títulos se ven como texto normal hasta que se les ponen clases.
- En el vídeo hay que explicar qué es Tailwind (clases de utilidad), dónde se configura (`vite.config.js` + `@import` en `index.css`) y por qué las reglas globales van en `@layer base`.
- `docs/plan-trabajo.md` y `CLAUDE.md` se actualizaron a esta decisión (estilos con clases, `@theme` y `@layer base`).
