import { Link } from "react-router";

// Vista 404: la ruta "*" de App.jsx la muestra cuando ninguna otra coincide.
const NotFound = () => {
  return (
    <section className="px-5 py-20 text-center">
      <p className="text-6xl font-bold text-amber-800">404</p>
      <h1 className="mt-4 text-2xl font-bold text-stone-900">Esta página no existe</h1>
      <p className="mt-2 text-stone-600">Puede que el enlace esté roto o que el libro se haya ido de viaje.</p>
      <Link
        to="/home"
        className="mt-6 inline-block rounded bg-amber-800 px-5 py-3 font-semibold text-white hover:bg-amber-900"
      >
        Volver a los libros
      </Link>
    </section>
  );
};

export default NotFound;
