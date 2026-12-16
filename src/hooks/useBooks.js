import { useEffect, useMemo, useState } from "react";
import { books as allBooks } from "../data/books.js";

// Contrato del plan: useBooks(query) -> { books, loading }, filtra solo por título sin distinguir mayúsculas.
export const useBooks = (query = "") => {
  const [loadedQuery, setLoadedQuery] = useState(null);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setLoadedQuery(query);
    }, 150);

    return () => clearTimeout(timerId);
  }, [query]);

  const loading = loadedQuery !== query;

  const filteredByTitle = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return allBooks;

    return allBooks.filter((book) =>
      book.title.toLowerCase().includes(normalizedQuery)
    );
  }, [query]);

  return { books: filteredByTitle, loading };
};