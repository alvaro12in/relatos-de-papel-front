import { useHomeCatalog } from "../../hooks/useHomeCatalog.js";
import {
  DEFAULT_FEATURED_LIMIT,
  DEFAULT_VISIBLE_CATEGORIES_LIMIT,
} from "../../utils/catalogHelpers.js";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import CategorySection from "../../components/CategorySection/CategorySection.jsx";
import ResultsHeader from "../../components/ResultsHeader/ResultsHeader.jsx";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar.jsx";
import BookGrid from "../../components/BookGrid/BookGrid.jsx";
import CartPanel from "../../components/CartPanel/CartPanel.jsx";

const Home = ({
  featuredLimit = DEFAULT_FEATURED_LIMIT,
  categoriesLimit = DEFAULT_VISIBLE_CATEGORIES_LIMIT,
}) => {
  const {
    query,
    setQuery,
    debouncedQuery,
    selectedCategory,
    showAllCategories,
    filters,
    sortBy,
    setSortBy,
    loading,
    isResultsView,
    visibleCategorySummaries,
    featuredBooks,
    availableAuthors,
    filteredAndSortedBooks,
    handleToggleAllCategories,
    handleSelectCategory,
    handleShowFullCatalog,
    handleTogglePriceRange,
    handleFilterChange,
    handleClearSideFilters,
    handleReturnToFeatured,
  } = useHomeCatalog({ featuredLimit, categoriesLimit });

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8">
      <SearchBar query={query} onQueryChange={setQuery} />

      {/* Cuerpo en dos columnas en desktop: catálogo + carrito sticky */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <CategorySection
            categories={visibleCategorySummaries}
            selectedCategory={selectedCategory}
            showAll={showAllCategories}
            onSelectCategory={handleSelectCategory}
            onViewAll={handleToggleAllCategories}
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
              onAction={handleShowFullCatalog}
            />
          )}
        </div>
      {/* Panel lateral del carrito */}
        <CartPanel />
      </div>
    </div>
  );
};

export default Home;