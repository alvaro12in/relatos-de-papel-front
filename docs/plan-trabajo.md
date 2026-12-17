# Plan de trabajo — Actividad 1 (Grupo 16)

Entrega: **viernes 18 de diciembre de 2026**. Este documento dice **quién hace qué**, **qué archivos toca cada uno** y **qué ofrece cada pieza a las demás** (contratos), para poder trabajar en paralelo sin pisarnos.

Decisiones de fondo: ver [`adr/`](adr/README.md). Requisitos y rúbrica: ver `CLAUDE.md`.

---

## 1. Reparto

| Quién | Bloque | Rama(s) |
|---|---|---|
| **Pedro** | Base del proyecto → Auth + Perfil + Checkout → integración y despliegue | `feature/base`, `feature/auth` |
| **Alvaro** | Catálogo: búsqueda, listado y vista de libro | `feature/catalogo` |
| **Xosed** | Carrito + Landing + 404 | `feature/carrito` |

Cada uno tiene **su propio custom hook** y usa `useState`, `useEffect` y `useContext` en su parte, para poder explicarla en el vídeo y estar preparado para el examen.

### Estructura de carpetas (por tipo, como los ejemplos del profesor — ADR-0006)
```
src/
├── main.jsx          # StrictMode → AuthProvider → CartProvider → BrowserRouter → <App />
├── App.jsx           # solo las rutas, anidadas dentro de <Route element={<Layout />}>
├── index.css         # @import "tailwindcss" + @theme (colores y fuentes de la marca)
├── components/       # cada componente en su carpeta: Header/Header.jsx (+ Header.css solo si hace falta)
│   ├── Layout/       # Header + <main><Outlet /></main> + Footer
│   ├── Header/  Footer/  PrivateRoute/  LoginForm/  OrderList/
│   ├── SearchBar/  BookCard/  BookGrid/
│   └── CartPanel/  CartItem/  AddToCartButton/
├── views/            # una carpeta por vista: Home/Home.jsx
│   └── Landing/  Login/  Home/  BookDetail/  Checkout/  Profile/  NotFound/
├── context/
│   ├── auth/         # AuthContext.js (solo createContext) + AuthProvider.jsx (estado y value)
│   └── cart/         # CartContext.js + CartProvider.jsx
├── hooks/            # useLogin.js, useBooks.js, useBook.js, useDebounce.js, useCart.js
├── utils/            # funciones compartidas sin hooks ni JSX: formato.js (fechas, precios)
└── data/             # books.js, users.js, orders.js
```
- **Una carpeta por componente y por vista.** Los estilos son **clases de Tailwind en el JSX** (`className="text-xl font-bold"`, ADR-0007). Un `.css` propio al lado solo si algo no se puede hacer con clases.
- **Estilos globales**: los colores y fuentes de la marca van en `@theme` de `index.css` (así generan clases como `bg-papel`), y cualquier regla global en `@layer base`. Una regla suelta fuera de una capa anula las clases de Tailwind.
- **Contexto en dos archivos**: el `createContext()` por un lado y el `Provider` por otro (así lo hace el profesor y así no salta el aviso `only-export-components` de ESLint).
- **Componentes como función flecha con `export default` al final**, todos igual, para importarlos siempre sin llaves (`import Header from "…/Header/Header.jsx"`):
  ```jsx
  const Header = () => {
    return <header>…</header>;
  };

  export default Header;
  ```
  Nada de `export default () => {…}` sin nombre: en las React DevTools sale como `Anonymous` y el recargado en caliente de Vite funciona peor. Esto vale para `components/` y `views/`. Los hooks, los contextos y sus Providers usan export con nombre (`export const useCart = …`, `export const AuthContext = …`, `export const AuthProvider = …`), como en los ejemplos del profesor.
- **Router**: importamos de `"react-router"` (v8), no de `"react-router-dom"` como en los ejemplos del profesor (v7). Los componentes y hooks son los mismos.
- Ejemplo del profesor con esta forma: `02_React/Ejercicios/sesion-03-navegabilidad/02_rutas-protegidas-context/solucion/src/` en [DWFS-V2-GLOBAL](https://github.com/UnirCs/DWFS-V2-GLOBAL).

### Archivos de cada uno
Cada archivo tiene **un solo dueño**. Si necesitas cambiar un archivo de otro, avísale o pídeselo en su PR. Una carpeta de componente incluye su `.jsx` y, si lo tiene, su `.css`.

| Pedro | Alvaro | Xosed |
|---|---|---|
| `src/main.jsx`, `src/App.jsx` | `src/hooks/useBooks.js` | `src/context/cart/` |
| `src/index.css` (Tailwind y `@theme`) | `src/hooks/useDebounce.js` | `src/hooks/useCart.js` |
| `src/data/*` | `src/hooks/useBook.js` | `src/components/CartPanel/` |
| `src/context/auth/` | `src/components/SearchBar/` | `src/components/CartItem/` |
| `src/hooks/useLogin.js` | `src/components/BookCard/` | `src/components/AddToCartButton/` |
| `src/components/Layout/`, `Header/`, `Footer/` | `src/components/BookGrid/` | `src/views/Landing/` |
| `src/components/PrivateRoute/` | `src/views/Home/` | `src/views/NotFound/` |
| `src/components/LoginForm/`, `OrderList/` | `src/views/BookDetail/` | |
| `src/views/Login/`, `Profile/`, `Checkout/` | | |

**Componentes propios previstos: 19 + `App`** (12 componentes reutilizables, `Layout` y `PrivateRoute` incluidos, y 7 vistas). El mínimo es 10.

---

## 2. Rutas

| Ruta | Vista | Pública / 🔒 | Dueño |
|---|---|---|---|
| `/` | `Landing` | Pública | Xosed |
| `/login` | `Login` | Pública | Pedro |
| `/home` | `Home` (buscador + libros + carrito) | Pública | Alvaro |
| `/books/:bookId` | `BookDetail` (detalle + añadir + carrito) | Pública | Alvaro |
| `/checkout` | `Checkout` | 🔒 `PrivateRoute` | Pedro |
| `/profile` | `Profile` | 🔒 `PrivateRoute` | Pedro |
| `*` | `NotFound` | Pública | Xosed |

Todas las rutas van **anidadas** dentro de `<Route element={<Layout />}>`: `Layout` pinta `Header`, el `<Outlet />` (donde aparece la vista de la ruta) y `Footer`, así la cabecera y el pie se ven en todas las vistas. `AuthProvider`, `CartProvider` y `BrowserRouter` envuelven a `<App />` en `main.jsx`; `App.jsx` solo declara las rutas.

---

## 3. Contratos (lo que cada pieza ofrece a las demás)

La rama `feature/base` deja estos archivos creados con **estas firmas** y una implementación mínima, para que los demás puedan importarlos desde el primer día. Después, cada dueño completa la implementación **sin cambiar la firma**. Si hay que cambiarla, se avisa al grupo.

### Datos (`src/data/`, esquema del ADR-0004)
```js
// books.js  → ~500 libros
export const books = [{ id, isbn, title, author, category, price, stock, rating,
                        publishedYear, pages, cover, synopsis }, ...];
// users.js  → usuarios de prueba (contraseñas en claro, solo para la A1)
export const users = [{ id, username, password, name, email, address }, ...];
// orders.js → pedidos de prueba (≥ 5 por usuario)
export const orders = [{ id, userId, date, items: [{ bookId, title, quantity, price }],
                         total, status }, ...];
```

### `AuthContext` — Pedro
```js
const { user, login, logout } = useContext(AuthContext);
user                       // null o el usuario SIN la contraseña
login(email, password)     // → true si el correo y la contraseña coinciden con users.js; guarda en sessionStorage
logout()                   // borra user y sessionStorage
```

### `CartContext` — Xosed
```js
const { items, addToCart, removeFromCart, clearCart, total, count } = useCart();
items                 // [{ book, quantity }]
addToCart(book)       // si ya está, suma 1 a quantity
removeFromCart(bookId)
clearCart()
total                 // suma de price * quantity
count                 // suma de quantity (para el icono del Header)
// Se persiste en localStorage (ADR-0003)
```

### Hooks y componentes que se usan entre bloques
| Pieza | Dueño | Firma | La usa |
|---|---|---|---|
| `useBooks(query)` | Alvaro | `→ { books, loading }`, filtra **solo por título**, sin distinguir mayúsculas | `Home` |
| `useDebounce(value, delay)` | Alvaro | `→ debouncedValue` | `Home` / `useBooks` |
| `useBook(bookId)` | Alvaro | `→ { book, loading }`; `bookId` llega como **string** de `useParams` | `BookDetail` |
| `useLogin()` | Pedro | `→ { handleLogin(email, password), error, loading }` (el correo se compara en minúsculas); si va bien, `navigate(location.state?.from ?? "/profile")` | `Login` |
| `useCart()` | Xosed | `= useContext(CartContext)` | `CartPanel`, `AddToCartButton`, `Header`, `Checkout` |
| `<CartPanel />` | Xosed | Sin props. Lista `CartItem`, total, botón **Eliminar** por libro y botón **Ir al checkout** | Alvaro lo pone en `Home` y en `BookDetail` |
| `<AddToCartButton book={book} />` | Xosed | Llama a `addToCart(book)` | Alvaro lo pone **solo** en `BookDetail` |
| `<PrivateRoute>` | Pedro | Sin `user` → `<Navigate to="/login" state={{ from: location.pathname }} replace />` | `App.jsx` |
| `formatearPrecio(precio)` | Pedro | `src/utils/formato.js` → `"37,80 €"`. **Usarla siempre para mostrar precios** (nada de `toFixed` suelto) | `OrderCard`, `BookCard`, `BookDetail`, `CartPanel`, `Checkout` |
| `formatearFecha(fecha)` | Pedro | `src/utils/formato.js`: `"2026-12-08"` → `"8 de diciembre de 2026"` | `OrderCard` |
| `<OrderCard title date? items total />` | Pedro | Un pedido o resumen; `items` con forma de pedido `[{ bookId, title, quantity, price }]` | `OrderList`, `Checkout` |

### Reglas del enunciado que no se pueden romper
- **Solo se añade al carrito desde `BookDetail`.** `BookCard` y `Home` no llevan botón de añadir.
- **Pago en `Checkout`, en este orden:** `window.alert("Pedido realizado")` → `clearCart()` → `navigate("/home")`.
- **Navegación interna** solo con `<Link>`, `useNavigate` o `<Navigate>`. Nunca `<a href>` ni `window.location`.
- **Perfil:** datos del usuario + sus **últimos 5 pedidos** (filtrar `orders` por `userId`, ordenar por fecha descendente, `slice(0, 5)`).

---

## 4. Calendario

| Día | Pedro | Alvaro | Xosed |
|---|---|---|---|
| **Sáb 12 – Dom 13** | `feature/base`: datos, carpetas, rutas con vistas vacías, `Layout`/`Header`/`Footer`, colores de la marca en `@theme` y contratos. PR a `main` **el domingo como tarde** | Repasar la Clase 03 (hooks, `useEffect`, custom hooks) y el código de apoyo 03–04 | Repasar las Clases 03 y 04 (contexto, rutas) y el código de apoyo 02 y 06 |
| **Lun 14 – Mar 15** | `feature/auth`: Auth, Login, `PrivateRoute`, Perfil y Checkout | `feature/catalogo` | `feature/carrito` + Landing + 404 |
| **Mié 16** | Fusionar los PR, repaso final de estilos (Tailwind) con IA, repaso de la rúbrica | Revisar el PR de Xosed | Revisar el PR de Alvaro |
| **Jue 17** | Calcular métricas de IA. Grabar el vídeo (cada uno su parte) | | |
| **Vie 18** | Preparar el `.7z` y entregar (Pedro y Alvaro son los portavoces y deben entregar) | | |

---

## 5. Cómo trabajamos con Git y Vercel
1. Antes de empezar: `git switch main && git pull`.
2. Rama propia desde `main`: `git switch -c feature/<bloque>`.
3. Commits pequeños con prefijo: `feat:`, `fix:`, `style:`, `chore:`, `docs:`.
4. Comprobar `npm run build` antes de subir.
5. `git push -u origin feature/<bloque>` y abrir un **PR a `main`**. Vercel publica una **vista previa** en el PR: probadla antes de fusionar.
6. Otro miembro revisa el PR. Al fusionar en `main`, Vercel despliega a **producción**.
7. Nunca subir `node_modules`.

---

## 6. Registro de uso de IA (obligatorio, criterio 6)
- **Con Claude Code en este repo**: los prompts se guardan solos en [`prompts-ia.md`](prompts-ia.md) con vuestro nombre de git.
- **Con otra herramienta** (ChatGPT, Copilot…): copiad el prompt a mano en `prompts-ia.md` con el mismo formato (`## Prompt N` con el siguiente número libre, fecha, quién y el texto en un bloque).
- **Siempre**: añadid una fila en [`uso-ia.md`](uso-ia.md) con el resultado (✅ / 🟡 / ❌), qué hubo que corregir, las líneas que entraron (`git diff --stat`) y el tiempo ahorrado estimado. **Sed honestos**: las cifras del vídeo salen de ahí.
- Guardad capturas de los prompts más representativos en `docs/ia-capturas/`.

---

## 7. Videomemoria (≤ 20 minutos, participan todos)

| Parte | Quién | Minutos |
|---|---|---|
| Presentación, arranque en local (`npm install`, `npm run dev`) y estructura del proyecto | Pedro | 2 |
| Router: rutas, `PrivateRoute`, `state.from` y `replace` | Pedro | 2 |
| Auth: `AuthContext`, `useLogin`, Login y Perfil | Pedro | 2 |
| Catálogo: `useBooks`, `useDebounce`, `useBook`, búsqueda por título y vista de libro | Alvaro | 4 |
| Carrito: `CartContext`, `useCart`, `localStorage`, añadir/eliminar y Checkout (alerta → vaciar → redirigir) | Xosed (Checkout: Pedro) | 4 |
| Estilos: Tailwind (clases de utilidad, `@theme`, `@layer base`) y lo más destacable de cada parte | Quien hizo cada parte | 2 |
| Uso de IA: prompts, % correctas/incorrectas, líneas y tiempo ahorrado | Pedro | 2 |
| Despliegue en Vercel funcionando | Pedro | 1 |

Para cada componente y hook: **qué hace** y **por qué ese hook**, sin leer el código línea a línea.

---

## 8. Checklist de entrega
- [ ] Grupo registrado en **"Equipos"** del aula (si no, no se evalúa)
- [ ] Tabla de integrantes rellenada (va en el enunciado con integrantes)
- [ ] `.7z` (no zip ni rar) con: proyecto **sin `node_modules`** + **TXT con la URL de Vercel** + vídeo MP4 (o enlace **público** de OneDrive corporativo `@comunidadunir` si pasa de 50 MB; comprobarlo en una ventana de incógnito)
- [ ] Entregan **Pedro y Alvaro** el mismo archivo (Xosed, opcional)
- [ ] Recargar en `/books/1` y `/profile` en producción no da 404
- [ ] Vídeo ≤ 20 minutos
