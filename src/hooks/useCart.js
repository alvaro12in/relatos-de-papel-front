import { useContext } from "react";
import { CartContext } from "../context/cart/CartContext.js";

// Custom hook: evita repetir useContext(CartContext) en cada componente que usa el carrito.
export const useCart = () => useContext(CartContext);
