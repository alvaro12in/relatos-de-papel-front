# ADR-0002: Estado global con Context API (AuthContext y CartContext)

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** Grupo 16
- **Relacionado con:** criterio 2 (`useContext`) · Clase 03 (prop drilling) · Clase 04 (rutas dependientes de contexto)

## Contexto
La sesión del usuario y el carrito se usan en muchas vistas (cabecera, principal, libro, checkout, perfil). Pasarlos por props sería *prop drilling*. En clase se dijo que **no** se permite Redux ni Zustand.

## Decisión
Dos contextos, cada uno en su carpeta de `src/context/` (`auth/`, `cart/`) con el contexto y su `Provider` en archivos separados (ADR-0006):
- **`AuthContext`**: `user`, `login`, `logout`.
- **`CartContext`**: `items`, `addToCart`, `removeFromCart`, `clearCart`, `total`, `count` (firma exacta en `docs/plan-trabajo.md`).

Los dos envuelven al router en `main.jsx`, para que cualquier ruta pueda leerlos.

## Alternativas consideradas
- **Redux / Zustand**: prohibidos.
- **Un único contexto global**: mezcla responsabilidades; cualquier cambio en el carrito re-renderizaría lo que solo usa la sesión.
- **Props desde `App`**: *prop drilling*.

## Consecuencias
- Cubre `useContext` (criterio 2) de forma natural.
- Recordatorio de la Clase 03: el contexto **no ahorra renders**, ahorra pasar props por donde no se usan.
- El `PrivateRoute` lee `AuthContext` para decidir si deja pasar (ver ADR-0003).
