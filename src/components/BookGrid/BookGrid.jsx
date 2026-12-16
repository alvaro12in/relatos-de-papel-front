import BookCard from "../BookCard/BookCard.jsx";

const BookGrid = ({
  title,
  books = [],
  loading = false,
  compactColumns = false,
  actionLabel,
  onAction,
  onResetFilters,
}) => {
  const gridColsClass = compactColumns
    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
    : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4";

  return (
    <section
      aria-label={title || "Listado de libros"}
      className="flex min-w-0 flex-1 flex-col gap-5"
    >
      {title && (
        <header className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3">
          <h2 className="text-xl font-bold text-amber-900 sm:text-2xl">
            {title}
          </h2>
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="shrink-0 cursor-pointer text-sm font-semibold text-amber-800 underline underline-offset-4 transition-colors hover:text-amber-950 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
            >
              {actionLabel}
            </button>
          )}
        </header>
      )}

      {loading ? (
        <div
          role="status"
          className="rounded-xl border border-stone-200 bg-stone-50 px-6 py-12 text-center text-stone-600"
        >
          Cargando libros...
        </div>
      ) : books.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-stone-300 bg-stone-50 px-6 py-12 text-center">
          <p className="text-base text-stone-600">
            No se encontraron libros que coincidan con los filtros seleccionados.
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-md border border-amber-800 px-4 py-2 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      ) : (
        <ul className={`grid gap-5 ${gridColsClass}`}>
          {books.map((book) => (
            <li key={book.id} className="h-full">
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default BookGrid;