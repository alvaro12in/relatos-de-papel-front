import { Link } from "react-router";

// Argumentos de venta de la librería: se pintan con map para no repetir el JSX.
const ventajas = [
  { titulo: "Un catálogo enorme", texto: "Cientos de títulos de todos los géneros, desde clásicos hasta novedades." },
  { titulo: "Encuentra al instante", texto: "Busca por título y llega al libro que quieres en un segundo." },
  { titulo: "Tu carrito, siempre contigo", texto: "Lo que añadas se guarda aunque cierres la pestaña." },
];

// Vista de bienvenida (/): pública y sin lógica, solo marketing y enlaces.
const Landing = () => {
  return (
    <div>
      <section className="bg-amber-50 px-5 py-16 text-center sm:py-24">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold text-amber-900 sm:text-5xl">
          Cada libro es un viaje. Empieza el próximo en Relatos de Papel.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-stone-700">
          Tu librería online de confianza: historias para todos los gustos, a un clic de tu casa.
        </p>
        <Link
          to="/home"
          className="mt-8 inline-block rounded bg-amber-800 px-6 py-3 text-lg font-semibold text-white hover:bg-amber-900"
        >
          Explorar el catálogo
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-5 py-14 sm:grid-cols-3">
        {ventajas.map((ventaja) => (
          <article key={ventaja.titulo} className="rounded-lg border border-stone-200 p-6">
            <h2 className="text-xl font-bold text-amber-900">{ventaja.titulo}</h2>
            <p className="mt-2 text-stone-600">{ventaja.texto}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Landing;
