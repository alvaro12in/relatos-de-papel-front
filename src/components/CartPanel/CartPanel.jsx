import { Link } from "react-router";
import { useCart } from "../../hooks/useCart.js";
import { formatearPrecio } from "../../utils/formato.js";
import CartItem from "../CartItem/CartItem.jsx";

// Carrito visible como columna fija en un lateral (Home y BookDetail).
// sticky + top-4: al hacer scroll se queda a la vista; self-start evita que se estire
// hasta la altura de la columna vecina dentro de un contenedor flex o grid.
const CartPanel = () => {
  const { items, removeFromCart, total, count } = useCart();

  return (
    <aside className="sticky top-4 w-full self-start rounded-lg border border-stone-200 bg-amber-50 p-4 lg:w-80">
      <h2 className="mb-2 text-xl font-bold text-amber-900">Tu carrito ({count})</h2>

      {items.length === 0 ? (
        <p className="py-4 text-stone-600">Todavía no has añadido ningún libro.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <CartItem key={item.book.id} item={item} onRemove={removeFromCart} />
            ))}
          </ul>
          <p className="mt-3 flex justify-between text-lg font-bold text-stone-900">
            <span>Total</span>
            <span>{formatearPrecio(total)}</span>
          </p>
          <Link
            to="/checkout"
            className="mt-4 block rounded bg-amber-800 px-4 py-2 text-center font-semibold text-white hover:bg-amber-900"
          >
            Ir al checkout
          </Link>
        </>
      )}
    </aside>
  );
};

export default CartPanel;
