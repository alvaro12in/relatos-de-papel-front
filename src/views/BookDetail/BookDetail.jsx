import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { useBook } from "../../hooks/useBook.js";
import { formatearPrecio } from "../../utils/formato.js";
import {
  BOOK_FORMATS,
  getAvailableFormats,
  getBookReviews,
  getIdentifierMeta,
  getPricingMeta,
  getTechnicalSpecs,
  isBookAvailable,
  resolveBookFormat,
} from "../../utils/bookDetailHelpers.js";
import BookBreadcrumbs from "../../components/BookBreadcrumbs/BookBreadcrumbs.jsx";
import BookSpecs from "../../components/BookSpecs/BookSpecs.jsx";
import BookPurchaseActions from "../../components/BookPurchaseActions/BookPurchaseActions.jsx";
import BookReviews from "../../components/BookReviews/BookReviews.jsx";
import CartPanel from "../../components/CartPanel/CartPanel.jsx";

const BookDetail = () => {
  const { bookId } = useParams();
  const { book, loading } = useBook(bookId);

  // Solo se usa si el libro declara ambos formatos en un array; si no, manda el formato único del libro.
  const [formatSelection, setFormatSelection] = useState({ bookId, format: null });
const selectedFormat =
  formatSelection.bookId === bookId ? formatSelection.format : null;

  const availableFormats = useMemo(() => getAvailableFormats(book), [book]);
  const hasMultipleFormats = availableFormats.length > 1;
  const activeFormat = resolveBookFormat(book, selectedFormat);

  const available = useMemo(
    () => isBookAvailable(book, activeFormat),
    [book, activeFormat]
  );
  const identifier = useMemo(
    () => getIdentifierMeta(book, activeFormat),
    [book, activeFormat]
  );
  const pricing = useMemo(
    () => getPricingMeta(book, activeFormat, available),
    [book, activeFormat, available]
  );
  const specs = useMemo(
    () => getTechnicalSpecs(book, activeFormat),
    [book, activeFormat]
  );
  const reviews = useMemo(() => getBookReviews(book), [book]);

  if (loading) {
    return (
      <div
        role="status"
        className="mx-auto w-full max-w-[1600px] rounded-xl border border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-600"
      >
        <p>Cargando ficha del libro...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <section
        aria-labelledby="book-not-found-heading"
        className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-xl border border-stone-200 bg-amber-50 px-6 py-12 text-center"
      >
        <h1 id="book-not-found-heading" className="text-2xl font-bold text-amber-900">
          Libro no encontrado
        </h1>
        <p className="text-stone-700">
          No hemos encontrado ningún libro con el identificador solicitado.
        </p>
        <Link
          to="/home"
          className="mt-2 inline-block rounded bg-amber-800 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
        >
          Volver al catálogo
        </Link>
      </section>
    );
  }

  const formatBadgeLabel = activeFormat === BOOK_FORMATS.DIGITAL ? "Digital" : "Físico";
  const availabilityBadgeLabel = available ? "Disponible" : "Agotado";
  const availabilityBadgeClasses = available
    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
    : "border-stone-800 bg-stone-800 text-white";

  const noticeClasses = available
    ? "border-amber-200 bg-amber-50 text-amber-950"
    : "border-stone-300 bg-stone-100 text-stone-700";

  const getFormatTabClasses = (isActive) =>
    isActive
      ? "bg-white text-amber-900 shadow-xs ring-1 ring-stone-200"
      : "text-stone-600 hover:text-amber-900";

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <BookBreadcrumbs
          category={book.category}
          title={book.title}
          format={hasMultipleFormats ? activeFormat : null}
        />

        <article
          aria-labelledby="book-detail-title"
          className="grid grid-cols-1 items-start gap-8 md:grid-cols-[260px_1fr] xl:grid-cols-[300px_1fr]"
        >
          {/* Columna de portada */}
          <figure className="mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-xs md:mx-0">
            {book.cover ? (
              <img
                src={book.cover}
                alt={`Portada de ${book.title}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label={`Sin portada disponible para ${book.title}`}
                className="grid h-full w-full place-items-center p-6 text-center text-sm font-medium text-stone-500"
              >
                Sin portada
              </div>
            )}
          </figure>

          {/* Columna de información principal */}
          <div className="flex min-w-0 flex-col gap-5">
            {/* Badges superiores e identificador ISBN / eISBN */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded border border-stone-200 bg-amber-50 px-2.5 py-0.5 text-amber-900">
                {formatBadgeLabel}
              </span>
              <span className={`rounded border px-2.5 py-0.5 ${availabilityBadgeClasses}`}>
                {availabilityBadgeLabel}
              </span>
              <span className="font-mono text-xs font-normal text-stone-500">
                {identifier.label}: {identifier.value}
              </span>
            </div>

            {/* Selector de variante: SOLO se pinta si el libro trae un array con los 2 formatos */}
            {hasMultipleFormats && (
              <div
                role="group"
                aria-label="Seleccionar formato del libro"
                className="inline-flex w-fit rounded-lg border border-stone-200 bg-stone-100 p-1"
              >
                <button
                  type="button"
                  aria-pressed={activeFormat === BOOK_FORMATS.PHYSICAL}
                  onClick={() => setFormatSelection({ bookId, format: BOOK_FORMATS.PHYSICAL })}
                  className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 sm:text-sm ${getFormatTabClasses(
                    activeFormat === BOOK_FORMATS.PHYSICAL
                  )}`}
                >
                  Libro físico
                </button>
                <button
                  type="button"
                  aria-pressed={activeFormat === BOOK_FORMATS.DIGITAL}
                  onClick={() => setFormatSelection({ bookId, format: BOOK_FORMATS.DIGITAL })}
                  className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 sm:text-sm ${getFormatTabClasses(
                    activeFormat === BOOK_FORMATS.DIGITAL
                  )}`}
                >
                  Digital (eBook)
                </button>
              </div>
            )}

            <header className="flex flex-col gap-1">
              <h1
                id="book-detail-title"
                className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
              >
                {book.title || "Título sin especificar"}
              </h1>
              <p className="text-base text-stone-600">
                {book.author || "Autor desconocido"}
                {book.publishedYear ? ` · Publicado en ${book.publishedYear}` : ""}
              </p>
            </header>

            {/* Precio y nota de envío / estado */}
            <div className="flex flex-wrap items-baseline gap-3 border-y border-stone-200 py-3.5">
              <strong className="text-2xl font-bold text-amber-900 sm:text-3xl">
                {formatearPrecio(pricing.effectivePrice)}
              </strong>
              <span className="text-sm text-stone-600">{pricing.shippingNote}</span>
            </div>

            {/* Aviso contextual: agotado o acceso inmediato en digital */}
            {pricing.accessNotice && (
              <div
                role="note"
                className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${noticeClasses}`}
              >
                <p>{pricing.accessNotice}</p>
              </div>
            )}

            {/* Sinopsis */}
            {book.synopsis ? (
              <p className="text-base leading-relaxed text-stone-700">{book.synopsis}</p>
            ) : (
              <p className="text-sm italic text-stone-500">
                Sinopsis no disponible para esta edición.
              </p>
            )}

            {/* Ficha técnica adaptada a Físico o Digital */}
            <BookSpecs specs={specs} />

            {/* Controles de compra según disponibilidad y formato */}
            <BookPurchaseActions
              key={`${book.id}-${activeFormat}`}
              book={book}
              format={activeFormat}
              isAvailable={available}
            />
          </div>
        </article>

        <hr className="border-stone-200" />

        {/* Reseñas de lectores */}
        <BookReviews reviews={reviews} averageRating={book.rating} />
      </div>

      {/* Panel lateral del carrito */}
        <CartPanel />
    </div>
  );
};

export default BookDetail;