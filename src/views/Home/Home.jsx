import { useEffect,useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { books as allBooks } from "../../data/books.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useBooks } from "../../hooks/useBooks.js";
import {
  applyCatalogFilters,
  BOOK_CATEGORIES,
  DEFAULT_FEATURED_LIMIT,
  getCategorySummaries,
  getFeaturedBooks,
  getUniqueAuthors,
  INITIAL_FILTERS,
  sortBooks,
} from "../../utils/catalogHelpers.js";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import CategorySection from "../../components/CategorySection/CategorySection.jsx";
import ResultsHeader from "../../components/ResultsHeader/ResultsHeader.jsx";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar.jsx";
import BookGrid from "../../components/BookGrid/BookGrid.jsx";

const resolveValidCategory = (rawCategory) =>
  BOOK_CATEGORIES.includes(rawCategory) ? rawCategory : null; 

const Home = ({ featuredLimit = DEFAULT_FEATURED_LIMIT }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = resolveValidCategory(searchParams.get("category"));
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showFullCatalog, setShowFullCatalog] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState("rating-desc");
  
  // Sincroniza el estado si cambia la URL externamente (ej. clic en "Libros" del Header o botón Atrás)
  useEffect(() => {
    setSelectedCategory(urlCategory);
    if (urlCategory) {
      setShowFullCatalog(true);
    }
  }, [urlCategory]);  

  const debouncedQuery = useDebounce(query, 300);
  const { books: booksByTitle, loading } = useBooks(debouncedQuery);

  const isResultsView = Boolean(
    debouncedQuery.trim() || selectedCategory || showFullCatalog
  );

  const categorySummaries = useMemo(() => getCategorySummaries(allBooks), []);
  const featuredBooks = useMemo(
    () => getFeaturedBooks(allBooks, featuredLimit),
    [featuredLimit]
  );

  // Autores disponibles según la búsqueda/categoría activa (antes del filtro de autor)
  const availableAuthors = useMemo(() => {
    const scopeBooks = selectedCategory
      ? booksByTitle.filter((book) => book.category === selectedCategory)
      : booksByTitle;
    return getUniqueAuthors(scopeBooks);
  }, [booksByTitle, selectedCategory]);

  // Resultado final aplicando categoría + filtros laterales + ordenación
  const filteredAndSortedBooks = useMemo(() => {
    const filtered = applyCatalogFilters(booksByTitle, {
      selectedCategory,
      filters,
    });
    return sortBooks(filtered, sortBy);
  }, [booksByTitle, selectedCategory, filters, sortBy]);

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory((prev) => (prev === categoryName ? null : categoryName));
    setFilters((prev) => ({ ...prev, author: "" }));
    setShowFullCatalog(true);
  };

  const handleShowAll = () => {
    setSelectedCategory(null);
    setFilters((prev) => ({ ...prev, author: "" }));
    setShowFullCatalog(true);
  };

  const handleTogglePriceRange = (rangeId) => {
    setFilters((prev) => {
      const exists = prev.priceRanges.includes(rangeId);
      const nextRanges = exists
        ? prev.priceRanges.filter((id) => id !== rangeId)
        : [...prev.priceRanges, rangeId];
      return { ...prev, priceRanges: nextRanges };
    });
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleClearSideFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleReturnToFeatured = () => {
    setQuery("");
    setSelectedCategory(null);
    setShowFullCatalog(false);
    setFilters(INITIAL_FILTERS);
    setSortBy("rating-desc");
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <SearchBar query={query} onQueryChange={setQuery} />

        <CategorySection
          categories={categorySummaries}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          onViewAll={handleShowAll}
        />

        {isResultsView ? (
          <section aria-label="Resultados de búsqueda" className="flex flex-col gap-6">
            <ResultsHeader
              searchQuery={debouncedQuery}
              selectedCategory={selectedCategory}
              totalResults={filteredAndSortedBooks.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onClearSearchAndCategory={handleReturnToFeatured}
            />

            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <FilterSidebar
                filters={filters}
                availableAuthors={availableAuthors}
                onTogglePriceRange={handleTogglePriceRange}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearSideFilters}
              />

              <BookGrid
                books={filteredAndSortedBooks}
                loading={loading}
                compactColumns
                onResetFilters={handleClearSideFilters}
              />
            </div>
          </section>
        ) : (
          <BookGrid
            title="Libros destacados"
            books={featuredBooks}
            actionLabel="Ver catálogo completo"
            onAction={handleShowAll}
          />
        )}
      </div>

    </div>
  );
};

export default Home;