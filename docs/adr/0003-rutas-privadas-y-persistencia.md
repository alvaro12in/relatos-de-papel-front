# ADR-0003: Rutas privadas con PrivateRoute y persistencia en el navegador

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** Grupo 16
- **Relacionado con:** criterios 4 y 5 · Clase 04 (rutas dependientes de contexto y almacenamiento)

## Contexto
`/checkout` y `/profile` solo deben verse con sesión iniciada. El contexto vive en memoria: un F5 lo vacía y el usuario "se desloguea" (pregunta que salió en la Clase 04).

## Decisión
- **Guardián `PrivateRoute`** (`src/components/PrivateRoute/`, ver ADR-0006): si no hay `user`, devuelve `<Navigate to="/login" state={{ from: location.pathname }} replace />`; si hay, pinta la ruta.
- Tras el login: `navigate(location.state?.from ?? "/profile")`, que cumple "login correcto → perfil" y además devuelve al usuario a donde quería ir.
- **Sesión en `sessionStorage`**: se escribe al hacer login, se lee como valor inicial del `AuthProvider` y se borra en el logout.
- **Carrito en `localStorage`**: sobrevive a cerrar la pestaña.

## Alternativas consideradas
- **No persistir nada**: el enunciado no lo exige, pero recargar y perder la sesión daría mala impresión en el vídeo.
- **Sesión en `localStorage`**: el profesor desaconsejó guardar tokens ahí.
- **Cookies `HttpOnly`**: lo ideal para tokens según el profesor, pero necesitan back-end (A2/A3).

## Consecuencias
- Una ruta privada en el front es **UX, no seguridad**: en la A2 el back tendrá que validar el token en cada petición.
- `replace` evita que la ruta protegida quede en el historial (el botón "atrás" no vuelve a ella).
- Cualquier `*Storage` es legible desde JavaScript (riesgo de XSS); se acepta porque en la A1 no hay datos reales.
