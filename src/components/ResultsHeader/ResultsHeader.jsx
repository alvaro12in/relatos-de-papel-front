import { SORT_OPTIONS } from "../../utils/catalogHelpers.js";

const buildResultsHeading = (searchQuery, selectedCategory) => {
  const trimmedQuery = searchQuery.trim();

  if (trimmedQuery && selectedCategory) {
    return `Resultados para "${trimmedQuery}" en ${selectedCategory}`;
  }
  if (trimmedQuery) {
    return `Resultados para "${trimmedQuery}"`;
  }
  if (selectedCategory) {
    return `Resultados para "${selectedCategory}"`;
  }
  return "Catálogo completo";
};

const ResultsHeader = ({
  searchQuery = "",
  selectedCategory = null,
  totalResults = 0,
  sortBy,
  onSortChange,
  onClearSearchAndCategory,
}) => {
  const headingText = buildResultsHeading(searchQuery, selectedCategory);

  return (
    <header className="flex flex-col gap-4 border-b border-stone-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-2xl font-bold text-amber-900">
            {headingText}
          </h2>
          <button
            type="button"
            onClick={onClearSearchAndCategory}
            className="cursor-pointer rounded-full border border-stone-300 bg-stone-100 px-3 py-0.5 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-800 hover:bg-amber-50 hover:text-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            Volver a destacados
          </button>
        </div>
        <p className="mt-1 text-sm text-stone-600">
          Mostrando {totalResults} {totalResults === 1 ? "libro encontrado" : "libros encontrados"}
        </p>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <label htmlFor="catalog-sort" className="text-sm font-semibold text-stone-700">
          Ordenar:
        </label>
        <select
          id="catalog-sort"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          className="cursor-pointer rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 focus:border-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};

export default ResultsHeader;