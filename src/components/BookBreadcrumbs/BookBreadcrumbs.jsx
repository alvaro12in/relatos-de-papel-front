import { Link } from "react-router";
import { BOOK_FORMATS } from "../../utils/bookDetailHelpers.js";

const BookBreadcrumbs = ({ category, title, format }) => {
  const formatSuffix = format === BOOK_FORMATS.DIGITAL ? " (eBook)" : "";

  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-stone-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            to="/home"
            className="rounded transition-colors hover:text-amber-800 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            Inicio
          </Link>
        </li>

        {category && (
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-stone-400">
              /
            </span>
            <Link
              to={`/home?category=${encodeURIComponent(category)}`}
              className="rounded transition-colors hover:text-amber-800 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
            >
              {category}
            </Link>
          </li>
        )}

        <li aria-current="page" className="flex min-w-0 items-center gap-1.5">
          <span aria-hidden="true" className="text-stone-400">
            /
          </span>
          <strong className="truncate font-semibold text-stone-900">
            {title || "Detalle del libro"}
            {formatSuffix}
          </strong>
        </li>
      </ol>
    </nav>
  );
};

export default BookBreadcrumbs;