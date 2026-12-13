import { Link, NavLink } from "react-router";

// Enlaces del menú. Más adelante se añadirán el usuario (AuthContext)
// y el contador del carrito (useCart).
const enlaces = [
  { to: "/home", texto: "Libros" },
  { to: "/profile", texto: "Mi perfil" },
  { to: "/login", texto: "Iniciar sesión" },
];

// NavLink pasa { isActive } a className: true si la URL actual es la del enlace.
const claseEnlace = ({ isActive }) =>
  isActive
    ? "font-semibold text-amber-800 underline underline-offset-4"
    : "text-stone-600 hover:text-amber-800";

const Header = () => {
  return (
    <header className="border-b border-stone-200 bg-amber-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-amber-900">
          Relatos de Papel
        </Link>

        <nav className="flex gap-6">
          {enlaces.map((enlace) => (
            <NavLink key={enlace.to} to={enlace.to} className={claseEnlace}>
              {enlace.texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
