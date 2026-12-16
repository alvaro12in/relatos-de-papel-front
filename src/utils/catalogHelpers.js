export const DEFAULT_FEATURED_LIMIT = 4;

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