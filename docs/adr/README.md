# Decisiones de arquitectura (ADR)

Un **ADR** (*Architecture Decision Record*) es una nota corta que explica **qué decidimos, por qué y qué descartamos**. Sirve para no volver a discutir lo mismo y para explicar el proyecto en el vídeo y en el examen.

## Cómo añadir uno
1. Copia `0000-plantilla.md` como `NNNN-titulo-corto.md` con el siguiente número libre.
2. Rellénalo y añádelo a la tabla de abajo.
3. Si sustituye a otro, no lo borres: cambia el estado del viejo a "Sustituido por ADR-NNNN".

## Índice
| ADR | Decisión | Estado |
|---|---|---|
| [0001](0001-react-vite-react-router.md) | React 19 + Vite + React Router 8 en modo declarativo | Aceptado |
| [0002](0002-estado-global-context-api.md) | Estado global con Context API (`AuthContext`, `CartContext`) | Aceptado |
| [0003](0003-rutas-privadas-y-persistencia.md) | `PrivateRoute` + sesión en `sessionStorage` + carrito en `localStorage` | Aceptado |
| [0004](0004-datos-mock-y-esquema.md) | Datos de prueba en JS con un esquema reutilizable en la A2 | Aceptado |
| [0005](0005-uso-ia-modo-mixto.md) | IA en "modo mixto" con registro automático de prompts | Aceptado |
| [0006](0006-estructura-carpetas-por-tipo.md) | Carpetas por tipo como el profesor: una carpeta por componente, contexto en Context + Provider, `Layout` con `Outlet` | Aceptado |
| [0007](0007-estilos-con-tailwind.md) | Estilos con Tailwind CSS 4 (plugin de Vite, clases en el JSX; `.css` por componente opcional) | Aceptado |
