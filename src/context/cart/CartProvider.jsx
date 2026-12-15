import { useEffect, useState } from "react";
import { CartContext } from "./CartContext.js";

// Clave con la que se guarda el carrito en localStorage (ADR-0003).
const CLAVE_CARRITO = "carrito";

// Lee el carrito guardado. Si no hay nada (o el JSON está roto), empieza vacío.
const leerCarritoGuardado = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) ?? [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  // Cada elemento: { book, quantity }. Se pasa una función a useState ("inicialización
  // perezosa") para leer localStorage solo en el primer render y no en todos.
  const [items, setItems] = useState(leerCarritoGuardado);

  // Cada vez que cambia el carrito, se copia a localStorage.
  useEffect(() => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
  }, [items]);

  // Si el libro ya está en el carrito, suma 1 a su quantity; si no, lo añade con quantity 1.
  // Siempre se crea un array nuevo (map / spread)
  const addToCart = (book) => {
    setItems((actuales) => {
      const yaEsta = actuales.some((item) => item.book.id === book.id);
      if (yaEsta) {
        return actuales.map((item) =>
          item.book.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...actuales, { book, quantity: 1 }];
    });
  };

  // Quita del carrito el libro con ese id.
  const removeFromCart = (bookId) => {
    setItems((actuales) => actuales.filter((item) => item.book.id !== bookId));
  };

  // Vacía el carrito (se usa al pagar en Checkout).
  const clearCart = () => {
    setItems([]);
  };

  // Valores calculados a partir de items: no necesitan su propio estado.
  const total = items.reduce((suma, item) => suma + item.book.price * item.quantity, 0);
  const count = items.reduce((suma, item) => suma + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
};
