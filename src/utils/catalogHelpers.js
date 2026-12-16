export const DEFAULT_FEATURED_LIMIT = 4;
export const DEFAULT_VISIBLE_CATEGORIES_LIMIT = 4;

export const BOOK_CATEGORIES = [
  "Ciencia y tecnología",
  "Ensayo",
  "Fantasía",
  "Ficción",
  "Historia",
  "Infantil",
  "Novela negra",
  "Poesía",
];

export const INITIAL_FILTERS = {
  priceRanges: [], // ["under15", "15to25", "over25"]
  minRating: 0,    // 0 | 4 | 4.5
  yearRange: "all", // "all" | "2020plus" | "2000to2019" | "before2000"
  author: "",
  onlyAvailable: false,
};

export const PRICE_RANGE_OPTIONS = [
  { id: "under15", label: "Menos de 15 €" },
  { id: "15to25", label: "De 15 € a 25 €" },
  { id: "over25", label: "Más de 25 €" },
];

export const RATING_OPTIONS = [
  { value: 0, label: "Todas las valoraciones" },
  { value: 4.5, label: "4,5 ★ o más" },
  { value: 4, label: "4,0 ★ o más" },
];

export const YEAR_RANGE_OPTIONS = [
  { id: "all", label: "Cualquier fecha" },
  { id: "2020plus", label: "Desde 2020" },
  { id: "2000to2019", label: "Entre 2000 y 2019" },
  { id: "before2000", label: "Anteriores a 2000" },
];

export const SORT_OPTIONS = [
  { id: "rating-desc", label: "Mejor valorados" },
  { id: "price-asc", label: "Precio: menor a mayor" },
  { id: "price-desc", label: "Precio: mayor a menor" },
  { id: "year-desc", label: "Más recientes" },
  { id: "title-asc", label: "Título (A-Z)" },
];

export const getFeaturedBooks = (books = [], limit = DEFAULT_FEATURED_LIMIT) => {
  if (!Array.isArray(books) || limit <= 0) return [];

  return [...books]
    .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
    .slice(0, limit);
};

export const getCategorySummaries = (books = [], categories = BOOK_CATEGORIES) => {
  const safeBooks = Array.isArray(books) ? books : [];

  return categories.map((categoryName) => ({
    name: categoryName,
    count: safeBooks.filter((book) => book.category === categoryName).length,
  }));
};

export const getUniqueAuthors = (books = []) => {
  if (!Array.isArray(books)) return [];

  return [...new Set(books.map((book) => book.author).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "es")
  );
};

const matchesPriceRanges = (price, priceRanges = []) => {
  if (priceRanges.length === 0) return true;

  return priceRanges.some((rangeId) => {
    if (rangeId === "under15") return price < 15;
    if (rangeId === "15to25") return price >= 15 && price <= 25;
    if (rangeId === "over25") return price > 25;
    return false;
  });
};

const matchesYearRange = (year, yearRange = "all") => {
  if (yearRange === "2020plus") return year >= 2020;
  if (yearRange === "2000to2019") return year >= 2000 && year <= 2019;
  if (yearRange === "before2000") return year < 2000;
  return true;
};

export const applyCatalogFilters = (
  books = [],
  { selectedCategory = null, filters = INITIAL_FILTERS } = {}
) => {
  if (!Array.isArray(books)) return [];

  const {
    priceRanges = [],
    minRating = 0,
    yearRange = "all",
    author = "",
    onlyAvailable = false,
  } = filters;

  return books.filter((book) => {
    if (selectedCategory && book.category !== selectedCategory) return false;
    if (onlyAvailable && book.stock <= 0) return false;
    if (minRating > 0 && book.rating < minRating) return false;
    if (author && book.author !== author) return false;
    if (!matchesPriceRanges(book.price, priceRanges)) return false;
    if (!matchesYearRange(book.publishedYear, yearRange)) return false;
    return true;
  });
};

export const sortBooks = (books = [], sortBy = "rating-desc") => {
  if (!Array.isArray(books)) return [];

  return [...books].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "year-desc":
        return b.publishedYear - a.publishedYear;
      case "title-asc":
        return a.title.localeCompare(b.title, "es");
      case "rating-desc":
      default:
        return b.rating - a.rating;
    }
  });
};