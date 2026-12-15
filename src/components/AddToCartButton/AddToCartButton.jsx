import { useCart } from "../../hooks/useCart.js";

// Botón "Añadir al carrito". Solo se usa en BookDetail (regla del enunciado).
const AddToCartButton = ({ book }) => {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() => addToCart(book)}
      className="rounded bg-amber-800 px-5 py-3 font-semibold text-white hover:bg-amber-900"
    >
      Añadir al carrito
    </button>
  );
};

export default AddToCartButton;
