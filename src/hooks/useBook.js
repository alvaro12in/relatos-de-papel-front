import { useEffect, useState } from "react";
import { books } from "../data/books.js";

// bookId llega como string desde useParams() y devuelve { book, loading }.
export const useBook = (bookId) => {
  const [state, setState] = useState({ bookId: null, book: null });

  useEffect(() => {
    const timerId = setTimeout(() => {
      const numericId = Number(bookId);
      const foundBook =
        books.find(
          (item) => item.id === numericId || String(item.id) === String(bookId)
        ) ?? null;

      setState({ bookId, book: foundBook });
    }, 150);

    return () => clearTimeout(timerId);
  }, [bookId]);

  const loading = state.bookId !== bookId;
  const book = loading ? null : state.book;

  return { book, loading };
};