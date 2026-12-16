import {
  PRICE_RANGE_OPTIONS,
  RATING_OPTIONS,
  YEAR_RANGE_OPTIONS,
} from "../../utils/catalogHelpers.js";

const FilterSidebar = ({
  filters,
  availableAuthors = [],
  onTogglePriceRange,
  onFilterChange,
  onClearFilters,
}) => {
  return (
    <aside
      aria-label="Filtros del catálogo"
      className="w-full shrink-0 rounded-xl border border-stone-200 bg-stone-50 p-4 md:w-60"
    >
      <h3 className="border-b border-stone-200 pb-2.5 text-base font-bold text-amber-900">
        Filtros
      </h3>

      {/* Rango de precio */}
      <fieldset className="mt-4 border-b border-stone-200 pb-4">
        <legend className="text-sm font-bold text-stone-800">Rango de precio</legend>
        <div className="mt-2 flex flex-col gap-2">
          {PRICE_RANGE_OPTIONS.map((range) => {
            const checked = filters.priceRanges.includes(range.id);
            return (
              <label
                key={range.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-stone-700 hover:text-amber-900"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onTogglePriceRange(range.id)}
                  className="size-4 accent-amber-800"
                />
                <span>{range.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Valoración (rating) */}
      <fieldset className="mt-4 border-b border-stone-200 pb-4">
        <legend className="text-sm font-bold text-stone-800">Valoración</legend>
        <div className="mt-2 flex flex-col gap-2">
          {RATING_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-stone-700 hover:text-amber-900"
            >
              <input
                type="radio"
                name="min-rating"
                checked={filters.minRating === option.value}
                onChange={() => onFilterChange("minRating", option.value)}
                className="size-4 accent-amber-800"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Año de publicación (publishedYear) */}
      <fieldset className="mt-4 border-b border-stone-200 pb-4">
        <legend className="text-sm font-bold text-stone-800">Año de publicación</legend>
        <div className="mt-2 flex flex-col gap-2">
          {YEAR_RANGE_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-stone-700 hover:text-amber-900"
            >
              <input
                type="radio"
                name="year-range"
                checked={filters.yearRange === option.id}
                onChange={() => onFilterChange("yearRange", option.id)}
                className="size-4 accent-amber-800"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Autor (author) */}
      <div className="mt-4 border-b border-stone-200 pb-4">
        <label htmlFor="filter-author" className="block text-sm font-bold text-stone-800">
          Autor
        </label>
        <select
          id="filter-author"
          value={filters.author}
          onChange={(event) => onFilterChange("author", event.target.value)}
          className="mt-2 w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-sm text-stone-800 focus:border-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
        >
          <option value="">Todos los autores ({availableAuthors.length})</option>
          {availableAuthors.map((authorName) => (
            <option key={authorName} value={authorName}>
              {authorName}
            </option>
          ))}
        </select>
      </div>

      {/* Disponibilidad (stock) */}
      <div className="mt-4 pb-4">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-stone-700 hover:text-amber-900">
          <input
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={(event) => onFilterChange("onlyAvailable", event.target.checked)}
            className="size-4 accent-amber-800"
          />
          <span>Solo con stock disponible</span>
        </label>
      </div>

      <button
        type="button"
        onClick={onClearFilters}
        className="w-full cursor-pointer rounded-md bg-amber-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
      >
        Limpiar filtros
      </button>
    </aside>
  );
};

export default FilterSidebar;