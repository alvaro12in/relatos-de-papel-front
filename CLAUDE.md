# Relatos de Papel — Front-end (Actividad 1, Desarrollo Web Full Stack, UNIR)

Proyecto del **Grupo 16**: Pedro Eduardo Cajas Morales, Alvaro Jesús Munive Cala y Xosed Fabian Peñaloza.
Entrega: **18 de diciembre de 2026**. Responde siempre en **español**.

## Qué es
SPA de una librería online ("Relatos de Papel") hecha con **React 19 + Vite + React Router v7** (modo declarativo: `BrowserRouter`, `Routes`, `Route`).
Sin back-end ni peticiones HTTP: todos los datos son **mocks** en `src/data/`. Se despliega en **Vercel** (ya existe `vercel.json` con rewrites a `/`).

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
- Nunca subir `node_modules`.

## Estructura
```
src/
├── components/   # piezas reutilizables (Header, SearchBar, BookCard, BookGrid, CartPanel, CartItem, Footer…)
├── views/        # páginas (Landing, Login, Home, BookDetail, Checkout, Profile, NotFound)
├── context/      # AuthContext.jsx + AuthProvider, CartContext.jsx + CartProvider
├── hooks/        # custom hooks (useBooks, useBook, useLogin, useCart, useDebounce…)
├── routes/       # PrivateRoute.jsx
└── data/         # books.js (~500), users.js, orders.js
```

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

## Forma de trabajar (importante)
- Pedro quiere **aprender**: antes de escribir código no trivial, explica brevemente qué vas a hacer y por qué; después, resume qué hace cada pieza (hooks usados, por qué ese hook, de dónde viene el estado). Tendrá que explicarlo en el vídeo y en el examen.
- Haz cambios **pequeños y revisables**, en ramas `feature/...`, con commits descriptivos (`feat:`, `fix:`, `chore:`, `style:`).
- Comprueba que `npm run build` funciona antes de dar algo por terminado.

## Registro de uso de IA (OBLIGATORIO para la entrega)
El enunciado exige mostrar en el vídeo los prompts y resultados, e indicar: % de respuestas correctas o parcialmente correctas, % de incorrectas, líneas de código generadas con IA y tiempo ahorrado.

**Cada vez que generes o modifiques código, datos o estilos del proyecto**, añade una fila al final de `docs/uso-ia.md` (créalo si no existe con la cabecera de abajo):

```markdown
| # | Fecha | Quién | Herramienta | Para qué | Prompt (resumen fiel) | Resultado | Correcciones necesarias | Líneas | Tiempo ahorrado (estimado) |
|---|---|---|---|---|---|---|---|---|---|
```
- **Herramienta**: "Claude Code".
- **Resultado**: ✅ correcta · 🟡 parcial · ❌ incorrecta. Sé honesto: si el usuario tuvo que corregirte o pedirlo otra vez, márcalo 🟡 o ❌ y explica qué falló.
- **Líneas**: las que entraron al proyecto (cuenta con `git diff --stat`).
- Si el prompt fue muy representativo, sugiere a Pedro guardar una captura en `docs/ia-capturas/`.
