import { Link } from "react-router";
import { formatearPrecio } from "../../utils/formato.js";

const BookCard = ({ book }) => {
  if (!book) return null;

  const {
    id,
    title,
    author,
    price,
    stock,
    rating,
    category,
    pages,
    publishedYear,
    cover,
  } = book;
  const isAvailable = stock > 0;

  const stockBadgeClasses = isAvailable
    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
    : "border-stone-300 bg-stone-100 text-stone-600";

  return (
    <article className="group flex h-full flex-col rounded-xl border border-stone-200 bg-white p-3.5 shadow-xs transition-all hover:border-amber-700 hover:shadow-md">
      <Link
        to={`/books/${id}`}
        className="flex flex-1 flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-800"
      >
        <figure className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-stone-100 bg-stone-100">
          <img
            src={cover}
            alt={`Portada de ${title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </figure>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 text-xs font-medium">
          <span className="rounded border border-stone-200 bg-amber-50 px-2 py-0.5 text-amber-900">
            {category}
          </span>
          <span className={`rounded border px-2 py-0.5 ${stockBadgeClasses}`}>
            {isAvailable ? "Disponible" : "Agotado"}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-base font-bold text-stone-900 transition-colors group-hover:text-amber-800">
          {title}
        </h3>
      </Link>

      <p className="mt-1 line-clamp-1 text-sm text-stone-600">{author}</p>

      <p className="mt-1 text-xs text-stone-500">
        {pages} páginas · Publicado en {publishedYear}
      </p>

      <div className="mt-auto flex items-baseline justify-between border-t border-stone-200 pt-3">
        <span className="text-lg font-bold text-amber-900">
          {formatearPrecio(price)}
        </span>
        <span
          className="text-xs font-medium text-stone-600"
          aria-label={`Valoración ${rating} de 5`}
        >
          ★ {rating} / 5
        </span>
      </div>
    </article>
  );
};

export default BookCard;