# Relatos de Papel — Front-end (Actividad 1, Desarrollo Web Full Stack, UNIR)

Proyecto del **Grupo 16**: Pedro Eduardo Cajas Morales, Alvaro Jesús Munive Cala y Xosed Fabian Peñaloza.
Entrega: **18 de diciembre de 2026**. Responde siempre en **español**.

## Qué es
SPA de una librería online ("Relatos de Papel") hecha con **React 19 + Vite + React Router 8** (paquete `react-router` 8.5; modo declarativo: `BrowserRouter`, `Routes`, `Route`). Ver ADR-0001.
Sin back-end ni peticiones HTTP: todos los datos son **mocks** en `src/data/`. Se despliega en **Vercel**: el repo está enlazado desde el panel, cada merge a `main` despliega a producción y cada rama tiene su vista previa. `vercel.json` reescribe todas las rutas a `/index.html` para que recargar en `/books/3` no dé 404.

## Requisitos obligatorios (rúbrica)
| Criterio | Puntos |
|---|---|
| ≥ 10 componentes funcionales propios con JSX | 0,5 |
| Uso de `useState`, `useEffect` y `useContext` | 0,5 |
| ≥ 1 custom hook usado en algún componente (mejor si es original) | 1 |
| React Router con ≥ 4 rutas | 1 |
| **Vistas y funcionalidad mínima (abajo)** | **4,5** |
| Uso de IA documentado | 1 |
| Despliegue en Vercel | 0,5 |
| Videomemoria | 1 |

## Vistas (funcionalidad mínima — cumplir al pie de la letra)
1. **Landing** (`/`): pública.
2. **Login** (`/login`): formulario simple, sin registro (usuarios en mocks). Login correcto → redirige a **perfil** (o a la ruta protegida a la que se quería ir, vía `state.from`).
3. **Página principal** (`/home`): algunos libros + **barra de búsqueda arriba** que por ahora **filtra solo por título**. Clic en un libro → vista de libro.
4. **Vista de libro** (`/books/:bookId`): detalle + botón **añadir al carrito**. ⚠️ Es el **único** lugar desde el que se puede añadir al carrito (nunca desde la principal).
5. **Carrito**: visible (fijo o desplegable) **en la principal y en la vista de libro**. Permite **eliminar** libros y **ir al checkout**.
6. **Checkout** (`/checkout`) 🔒 protegida: resumen de lo que se compra + botón de pago. Al pagar, **en este orden**: `window.alert("Pedido realizado")` → **vaciar el carrito** → **redirigir a la principal**.
7. **Perfil** (`/profile`) 🔒 protegida: datos del usuario + **últimos 5 pedidos**.
8. **404** (`*`).

## Restricciones técnicas
- Solo componentes **funcionales** con hooks. Nada de clases.
- Estado global con **Context API** (`AuthContext`, `CartContext`). **Prohibido** Redux, Zustand, Next, Angular o Vue.
- Navegación interna **siempre** con `<Link>` / `useNavigate` / `<Navigate>`; nunca `<a href>` ni `window.location` para rutas propias (recargan y pierden el estado).
- Rutas privadas con un guardián `PrivateRoute` que redirige a `/login` con `state={{ from }}` y `replace`.
- La sesión se persiste en `sessionStorage` (para no perderla al recargar). El carrito puede persistirse en `localStorage`.
- Se permiten librerías de estilos o iconos, pero los ≥ 10 componentes deben ser propios.
- **Estilos con Tailwind CSS 4** (ADR-0007): clases en el JSX; `src/index.css` solo lleva `@import "tailwindcss"`, el `@theme` de la marca y reglas globales dentro de `@layer base` (una regla fuera de capa anula las clases). Un `.css` por componente solo si algo no se puede hacer con clases.
- Nunca subir `node_modules`.

## Estructura
```
src/
├── main.jsx      # AuthProvider → CartProvider → BrowserRouter → <App />
├── App.jsx       # solo rutas, anidadas en <Route element={<Layout />}>
├── components/   # una carpeta por componente (estilos con Tailwind; .css solo si hace falta): Layout/, Header/, Footer/, PrivateRoute/, SearchBar/, BookCard/…
├── views/        # una carpeta por vista: Landing/, Login/, Home/, BookDetail/, Checkout/, Profile/, NotFound/
├── context/      # auth/ (AuthContext.js + AuthProvider.jsx), cart/ (CartContext.js + CartProvider.jsx)
├── hooks/        # custom hooks (useBooks, useBook, useLogin, useCart, useDebounce…)
└── data/         # books.js (~500), users.js, orders.js
```
Sigue la convención de los ejemplos del profesor (ADR-0006). Se importa de `"react-router"` (v8), no de `"react-router-dom"`.

**Ejemplos del profesor**: https://github.com/UnirCs/DWFS-V2-GLOBAL (`02_React/Codigo de apoyo` y `02_React/Ejercicios`). Cuando Pedro pregunte si hay un ejemplo de algo, dale la ruta exacta del archivo para que **lo lea él** y dile qué mirar; no le copies el código.

## Esquema de datos
```js
// book
{ id, isbn, title, author, category, price, stock, rating, publishedYear, pages, cover, synopsis }
// user
{ id, username, password, name, email, address }
// order
{ id, userId, date, items: [{ bookId, title, quantity, price }], total, status }
```
Este esquema se reutilizará en la **Actividad 2 (back-end con Spring)**: no cambiarlo sin avisar.

## Plan de trabajo del grupo
`docs/plan-trabajo.md` fija el reparto (Pedro: base + auth + checkout; Alvaro: catálogo; Xosed: carrito + landing + 404), **qué archivos son de quién** y los **contratos** de `AuthContext`, `CartContext`, hooks y componentes compartidos. Respeta esas firmas; si una tarea obliga a cambiar un contrato o a tocar archivos de otro miembro, avisa antes de hacerlo.

## Decisiones (ADR)
Las decisiones de arquitectura y de forma de trabajar están en `docs/adr/` (índice en `docs/adr/README.md`). **Consúltalas antes de proponer algo que las contradiga**, y cuando se tome una decisión nueva (librería, estructura, esquema de datos, cambio de enfoque) crea un ADR nuevo con la plantilla `docs/adr/0000-plantilla.md`. Si una decisión cambia, no borres el ADR viejo: márcalo "Sustituido por ADR-XXXX".

## Forma de trabajar (importante)
- Pedro quiere **aprender**: antes de escribir código no trivial, explica brevemente qué vas a hacer y por qué; después, resume qué hace cada pieza (hooks usados, por qué ese hook, de dónde viene el estado). Tendrá que explicarlo en el vídeo y en el examen.
- Haz cambios **pequeños y revisables**, en ramas `feature/...`, con commits descriptivos (`feat:`, `fix:`, `chore:`, `style:`).
- **Pull requests: los abre Pedro.** No los crees tú (ni con `gh` ni de otra forma) salvo que te lo pida expresamente en ese momento. Cuando una rama esté lista, súbela si te lo pide y prepárale título y descripción para copiar. **Nunca** añadas a la descripción la línea "🤖 Generated with Claude Code" ni ninguna otra atribución a Claude (también está desactivado en `.claude/settings.json` → `attribution.pr`).
- **Commits sin atribución a Claude**: no añadas `Co-Authored-By: Claude…` ni líneas parecidas (desactivado en `attribution.commit`). El uso de IA se documenta en `docs/uso-ia.md` y `docs/prompts-ia.md`, no en el historial de git.
- Comprueba que `npm run build` funciona antes de dar algo por terminado.

### Modo mixto (acordado con Pedro el 12/12/2026)
El profe pide usar la IA "en modo valida, sugiere, explícame, no en modo hazme", y el examen (sin IA, leyendo código) pregunta por lo que hicimos. El reparto es este:

| Parte | Quién la escribe | Cómo |
|---|---|---|
| **Datos de prueba** (`src/data/`: ~500 libros, usuarios, pedidos) | Claude | Lo pide el enunciado. Generarlos con un script o en bloques, no a mano |
| **CSS / estilos** (clases de Tailwind) | Claude | Lo pide el enunciado. Explicar las clases y reglas más destacables (para el vídeo) |
| Configuración (Vercel, `.gitignore`, empaquetado `.7z`) | Claude | — |
| **Lógica de React**: contextos, `PrivateRoute`, custom hooks, router, vistas, checkout | Claude, **en piezas pequeñas** | Una pieza por vez (un contexto, un hook, una vista). Antes: qué y por qué. Después: qué hook usa, de dónde viene el estado y una pregunta tipo examen para que Pedro compruebe que lo entiende. No encadenar varias piezas sin que Pedro las revise |
| Revisión y depuración | Claude | Explicar por qué falla, no solo arreglarlo |

Lo que **no** hace Claude: grabar el vídeo, entregar en Moodle, registrar el grupo ni inventar las métricas de IA (salen de `docs/uso-ia.md`).

## Registro de uso de IA (OBLIGATORIO para la entrega)
El enunciado exige mostrar en el vídeo los prompts y resultados, e indicar: % de respuestas correctas o parcialmente correctas, % de incorrectas, líneas de código generadas con IA y tiempo ahorrado.

**Prompts literales y respuestas**: se guardan solos en `docs/prompts-ia.md` gracias a dos hooks de `.claude/settings.json`: `UserPromptSubmit` (`.claude/hooks/guardar_prompt.py`) guarda el prompt y `Stop` (`.claude/hooks/guardar_respuesta.py`) añade debajo tu respuesta, plegada en `<details>`. No los copies a mano. Las sesiones listadas en `.claude/hooks/sesiones-sin-registro.local` (no se sube a git) no se registran. Para rellenar respuestas que falten: `python3 -I .claude/hooks/guardar_respuesta.py --rellenar ~/.claude/projects/<proyecto>/*.jsonl`. En `uso-ia.md` cita el número de prompt (p. ej. "Prompt 7"); los números no se reutilizan aunque se borren prompts (el hook numera con el máximo + 1).
- **Limpieza para el vídeo** (al final del proyecto, solo cuando Pedro lo pida): se pueden quitar de `prompts-ia.md` los prompts que no aporten. **Antes** hay que calcular las métricas del criterio 6 (% correctas, parciales, incorrectas, líneas, tiempo) con **todos** los prompts. En `uso-ia.md` no se borra nada: es el registro honesto del que salen las cifras.

**Cada vez que generes o modifiques código, datos o estilos del proyecto**, añade una fila al final de `docs/uso-ia.md` (créalo si no existe con la cabecera de abajo):

```markdown
| # | Fecha | Quién | Herramienta | Para qué | Prompt (resumen fiel) | Resultado | Correcciones necesarias | Líneas | Tiempo ahorrado (estimado) |
|---|---|---|---|---|---|---|---|---|---|
```
- **Herramienta**: "Claude Code".
- **Resultado**: ✅ correcta · 🟡 parcial · ❌ incorrecta. Sé honesto: si el usuario tuvo que corregirte o pedirlo otra vez, márcalo 🟡 o ❌ y explica qué falló.
- **Líneas**: las que entraron al proyecto (cuenta con `git diff --stat`).
- Si el prompt fue muy representativo, sugiere a Pedro guardar una captura en `docs/ia-capturas/`.
