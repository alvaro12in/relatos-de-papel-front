# ADR-0006: Estructura de carpetas por tipo, como los ejemplos del profesor

- **Estado:** Aceptado (el `.css` por componente lo matiza ADR-0007: con Tailwind pasa a ser opcional)
- **Fecha:** 2026-12-12
- **Decidido por:** Pedro (pendiente de comentar con Alvaro y Xosed)
- **Relacionado con:** criterio 1 (≥ 10 componentes) · criterio 4 (rutas) · ADR-0002 · ADR-0003 · repo del profesor [DWFS-V2-GLOBAL](https://github.com/UnirCs/DWFS-V2-GLOBAL)

## Contexto
React no impone una estructura de carpetas (a diferencia de Angular, con sus módulos y su CLI). Somos tres trabajando en paralelo y hay que explicar todos los componentes en el vídeo, así que conviene una estructura simple, conocida por el profesor y en la que cada archivo tenga un dueño claro.

## Decisión
Estructura **por tipo**, con las convenciones del código de apoyo y los ejercicios del profesor (`02_React/Ejercicios/sesion-03-navegabilidad/02_rutas-protegidas-context`):
- `components/` y `views/`: **una carpeta por componente o vista**, con su `.jsx` y su `.css` (`components/Header/Header.jsx` + `Header.css`).
- `context/auth/` y `context/cart/`: el contexto en **dos archivos**, `XContext.js` (solo `createContext()`) y `XProvider.jsx` (el estado y el `value`).
- `components/Layout/`: `Header` + `<Outlet />` + `Footer`. En `App.jsx` todas las rutas van anidadas dentro de `<Route element={<Layout />}>`.
- `main.jsx` monta `AuthProvider` → `CartProvider` → `BrowserRouter` → `<App />`; `App.jsx` solo declara las rutas.
- `PrivateRoute` va en `components/PrivateRoute/` (desaparece la carpeta `routes/`).
- `hooks/` y `data/` sin cambios.
- Nombre `views/` (el enunciado habla de "vistas"); el profesor usa `pages/`, que sería igual de válido.

## Alternativas consideradas
- **Por funcionalidad** (`features/catalogo`, `features/carrito`…): se parece a los módulos de Angular, pero para ~19 componentes añade niveles sin aportar, y el profesor no la usa.
- **Hexagonal / capa `services/`** entre hooks y datos: facilitaría la A2, pero se descartó por ahora para no añadir una capa más que explicar.
- **Archivos sueltos** (`components/Header.jsx` sin carpeta) y `Header`/`Footer` fuera de `Routes`: era la propuesta inicial del plan; se cambia para seguir la convención del profesor y aprovechar `Layout` + `Outlet`.

## Consecuencias
- Cada carpeta tiene un único dueño (ver `docs/plan-trabajo.md`), lo que reduce conflictos al fusionar.
- Suma un componente (`Layout`): 19 componentes propios + `App`.
- En el vídeo hay que explicar las **rutas anidadas** y qué hace `<Outlet />`.
- Los ejemplos del profesor importan de `"react-router-dom"` (v7); nosotros de `"react-router"` (v8, ADR-0001).
