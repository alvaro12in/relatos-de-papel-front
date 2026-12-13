import { startTransition, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../context/auth/AuthContext.js";

// Enlaces del menú. soloConSesion: true → solo con sesión; false → solo sin sesión;
// sin la propiedad → siempre. Más adelante, el contador del carrito (useCart).
const enlaces = [
  { to: "/home", texto: "Libros" },
  { to: "/profile", texto: "Mi perfil", soloConSesion: true },
  { to: "/login", texto: "Iniciar sesión", soloConSesion: false },
];

const claseEnlace = ({ isActive }) =>
  isActive
    ? "font-semibold text-amber-800 underline underline-offset-4"
    : "text-stone-600 hover:text-amber-800";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const haySesion = Boolean(user);
  const enlacesVisibles = enlaces.filter(
    (enlace) => enlace.soloConSesion === undefined || enlace.soloConSesion === haySesion
  );

  // React Router cambia la URL dentro de una transición (prioridad baja). Si logout()
  // fuera fuera de ella, React pintaría antes "sin usuario en /profile" y PrivateRoute
  // mandaría a /login. Dentro de startTransition, los dos cambios se pintan juntos.
  const handleLogout = () => {
    startTransition(() => {
      logout();
      navigate("/home"); // fuera de las páginas protegidas
    });
  };

  // Distribución del wireframe ("Cabecera / Completa" en Penpot): logo a la izquierda,
  // buscador en el centro y menú a la derecha, repartidos con justify-between.
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-stone-200 bg-amber-50 px-5 py-5 sm:px-[30px]">
      <Link to="/" className="flex shrink-0 items-center gap-2.5 text-xl font-bold text-amber-900">
        <span aria-hidden="true" className="grid size-11 place-items-center rounded bg-amber-800 text-base text-amber-50">RP</span>
        Relatos de papel
      </Link>

      {/* Centro: el buscador del wireframe (input + "Buscar libros") cuando exista SearchBar */}

      <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-lg">
        {enlacesVisibles.map((enlace) => (
          <NavLink key={enlace.to} to={enlace.to} className={claseEnlace}>
            {enlace.texto}
          </NavLink>
        ))}

        {user && (
          <>
            <span className="hidden text-stone-500 md:inline">Hola, {user.name}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded border border-amber-800 px-3 py-2 font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
            >
              Cerrar sesión
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
