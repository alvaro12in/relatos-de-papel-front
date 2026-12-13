// Versión mínima con la firma del contrato (docs/plan-trabajo.md, sección 3).
// Xosed completa las funciones y la persistencia en localStorage (ADR-0003)
// sin cambiar los nombres ni lo que reciben.
// Quitar esta línea al completarlas (ahora los parámetros aún no se usan):
/* eslint-disable no-unused-vars */
import { useState } from "react";
import { CartContext } from "./CartContext.js";
export const CartProvider = ({ children }) => {
  // Cada elemento: { book, quantity }
  const [items, setItems] = useState([]);

  // Si el libro ya está en el carrito, suma 1 a su quantity; si no, lo añade con quantity 1.
  const addToCart = (book) => {
    // TODO (Xosed): usar setItems
  };

  // Quita del carrito el libro con ese id.
  const removeFromCart = (bookId) => {
    // TODO (Xosed): usar setItems
  };

  // Vacía el carrito (se usa al pagar en Checkout).
  const clearCart = () => {
    // TODO (Xosed): usar setItems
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
