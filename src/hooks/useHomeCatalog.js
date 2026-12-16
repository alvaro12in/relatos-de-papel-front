import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { books as allBooks } from "../data/books.js";
import { useDebounce } from "./useDebounce.js";
import { useBooks } from "./useBooks.js";
import {
  applyCatalogFilters,
  BOOK_CATEGORIES,
  DEFAULT_FEATURED_LIMIT,
  DEFAULT_VISIBLE_CATEGORIES_LIMIT,
  getCategorySummaries,
  getFeaturedBooks,
  getUniqueAuthors,
  INITIAL_FILTERS,
  sortBooks,
} from "../utils/catalogHelpers.js";

const resolveValidCategory = (rawCategory) =>
  BOOK_CATEGORIES.includes(rawCategory) ? rawCategory : null;

export const useHomeCatalog = ({
  featuredLimit = DEFAULT_FEATURED_LIMIT,
  categoriesLimit = DEFAULT_VISIBLE_CATEGORIES_LIMIT,
} = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = resolveValidCategory(searchParams.get("category"));
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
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

  const allCategorySummaries = useMemo(() => getCategorySummaries(allBooks), []);
  const visibleCategorySummaries = useMemo(() => {
    if (showAllCategories) return allCategorySummaries;
    return allCategorySummaries.slice(0, categoriesLimit);
  }, [allCategorySummaries, showAllCategories, categoriesLimit]);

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

  const syncCategoryInUrl = (nextCategory) => {
    if (nextCategory) {
      setSearchParams({ category: nextCategory }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleToggleAllCategories = () => {
    setShowAllCategories((prev) => !prev);
  };

  const handleSelectCategory = (categoryName) => {
    const nextCategory = selectedCategory === categoryName ? null : categoryName;
    setSelectedCategory(nextCategory);
    setFilters((prev) => ({ ...prev, author: "" }));
    setShowFullCatalog(true);
    syncCategoryInUrl(nextCategory);
  };

  const handleShowFullCatalog = () => {
    setSelectedCategory(null);
    setFilters((prev) => ({ ...prev, author: "" }));
    setShowFullCatalog(true);
    syncCategoryInUrl(null);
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
    syncCategoryInUrl(null);
  };

  return {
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
  };
};