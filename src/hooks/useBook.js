import { useEffect, useState } from "react";
import { books } from "../data/books.js";

//bookId llega como string desde useParams() y devuelve { book, loading }.
export const useBook = (bookId) => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timerId = setTimeout(() => {
      const numericId = Number(bookId);
      const foundBook =
        books.find((item) => item.id === numericId || String(item.id) === String(bookId)) ?? null;

      setBook(foundBook);
      setLoading(false);
    }, 150);

    return () => clearTimeout(timerId);
  }, [bookId]);

  return { book, loading };
};