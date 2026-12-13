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

  return (
    <header className="border-b border-stone-200 bg-amber-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-amber-900">
          Relatos de Papel
        </Link>

        <nav className="flex items-center gap-6">
          {enlacesVisibles.map((enlace) => (
            <NavLink key={enlace.to} to={enlace.to} className={claseEnlace}>
              {enlace.texto}
            </NavLink>
          ))}

          {user && (
            <>
              <span className="text-sm text-stone-700">Hola, {user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded border border-amber-800 px-3 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
              >
                Cerrar sesión
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
