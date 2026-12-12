# ADR-0001: React 19 + Vite + React Router (última versión) en modo declarativo

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** Grupo 16
- **Relacionado con:** criterios 1, 2 y 4 de la rúbrica · Clases 02 y 04

## Contexto
El enunciado pide una SPA con React (la última versión con soporte) y React Router. Prohíbe frameworks como Next, Angular o Vue. El enunciado dice "React Router V6"; en la Clase 04 el profesor pidió "la última" (entonces habló de la v7). El proyecto base instaló la última disponible: **`react-router` 8.5.4**, que sigue ofreciendo la misma API declarativa (comprobado: exporta `BrowserRouter`, `Routes`, `Route`, `Link`, `Navigate`, `Outlet`, `useNavigate`, `useParams` y `useLocation`).

## Decisión
- **React 19** (`react` 19.3) con **Vite** 8, creado con `npm create vite@latest`, como se recomendó en clase.
- **React Router 8 en modo declarativo**: `BrowserRouter` + `Routes` + `Route`, igual que en el código de apoyo (UNIR Supplies 05 y 06). Todo se importa del paquete `react-router`; no hace falta `react-router-dom`.
- JavaScript (no TypeScript).

## Alternativas consideradas
- **Modo *data router*** (`createBrowserRouter`, *loaders*): no se vio en clase y no lo necesitamos sin back-end.
- **Bajar a v6 o v7**: el profesor pidió la última, y la API declarativa que usamos es la misma.
- **TypeScript**: está permitido, pero añade curva de aprendizaje con solo 6 días por delante.

## Consecuencias
- El código se parece al de las clases: más fácil de explicar en el vídeo y en el examen.
- En el vídeo conviene aclarar que usamos v8 aunque el enunciado diga v6 (el profesor pidió la última y los conceptos son los mismos).
- Navegación interna siempre con `<Link>`, `useNavigate` o `<Navigate>`; nunca con `<a href>` ni `window.location`, porque recargan la página y se pierde el estado.
- Para desplegar en Vercel, `vercel.json` reescribe todas las rutas a `/index.html`; si no, recargar en `/books/3` da 404. Como todo acaba en `index.html`, las URLs inexistentes las atrapa React Router con `path="*"` (vista 404).
