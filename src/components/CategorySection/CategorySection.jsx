const CategorySection = ({
  categories = [],
  selectedCategory,
  showAll = false,
  onSelectCategory,
  onViewAll,
}) => {
  return (
    <section aria-labelledby="categories-heading" className="flex flex-col gap-4">
      <header className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3">
        <h2 id="categories-heading" className="text-xl font-bold text-amber-900 sm:text-2xl">
          Categorías de libros
        </h2>
        {categories.length > 0 && onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            aria-expanded={showAll}
            className="shrink-0 cursor-pointer text-sm font-semibold text-amber-800 underline underline-offset-4 transition-colors hover:text-amber-950 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            {showAll ? "Ver menos" : "Ver todas"}
          </button>
        )}
      </header>

      {categories.length === 0 ? (
        <p className="py-4 text-stone-600">No hay categorías disponibles.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {categories.map(({ name, count }) => {
            const isSelected = selectedCategory === name;
            const cardClasses = isSelected
              ? "border-amber-800 bg-amber-50 text-amber-950 ring-1 ring-amber-800"
              : "border-stone-200 bg-white text-stone-900 hover:border-amber-700 hover:bg-amber-50/50";

            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectCategory(name)}
                  className={`flex w-full cursor-pointer flex-col items-start rounded-lg border p-3.5 text-left shadow-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 ${cardClasses}`}
                >
                  <strong className="line-clamp-1 text-sm font-bold sm:text-base">
                    {name}
                  </strong>
                  <span className="mt-1 text-xs font-medium text-stone-600 sm:text-sm">
                    {count} {count === 1 ? "Título" : "Títulos"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default CategorySection;