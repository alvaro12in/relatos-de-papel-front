import { formatearPrecio } from "../../utils/formato.js";

// Una línea del carrito: título, cantidad × precio y botón Eliminar.
// Es "tonto": recibe todo por props y avisa con onRemove; el estado vive en CartContext.
const CartItem = ({ item, onRemove }) => {
  const { book, quantity } = item;

  return (
    <li className="flex items-start justify-between gap-3 border-b border-stone-200 py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="font-semibold text-stone-900">{book.title}</p>
        <p className="text-sm text-stone-600">
          {quantity} × {formatearPrecio(book.price)}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="font-semibold text-amber-900">
          {formatearPrecio(book.price * quantity)}
        </span>
        <button
          type="button"
          onClick={() => onRemove(book.id)}
          className="rounded border border-red-700 px-2 py-1 text-sm font-semibold text-red-700 hover:bg-red-700 hover:text-white"
        >
          Eliminar
        </button>
      </div>
    </li>
  );
};

export default CartItem;
