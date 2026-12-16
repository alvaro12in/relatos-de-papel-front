import { useEffect, useState } from "react";
import { useCart } from "../../hooks/useCart.js";
import AddToCartButton from "../AddToCartButton/AddToCartButton.jsx";
import { BOOK_FORMATS } from "../../utils/bookDetailHelpers.js";

const BookPurchaseActions = ({ book, format, isAvailable }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [notifyRequested, setNotifyRequested] = useState(false);

  const maxStock = Math.max(1, Number(book?.stock ?? 1));

  useEffect(() => {
    setQuantity(1);
    setNotifyRequested(false);
  }, [book?.id, format]);

  if (!book) return null;

  // Variante 1: Libro agotado (ej. libro físico con stock === 0)
  if (!isAvailable) {
    return (
      <section
        aria-label="Opciones de compra no disponibles"
        className="flex flex-col gap-3 pt-1"
      >
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="book-quantity-disabled"
              className="text-xs font-semibold text-stone-500"
            >
              Cantidad
            </label>
            <input
              id="book-quantity-disabled"
              type="number"
              value={1}
              disabled
              aria-disabled="true"
              className="w-24 cursor-not-allowed rounded border border-stone-200 bg-stone-100 px-3 py-2.5 text-sm text-stone-400"
            />
          </div>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="cursor-not-allowed rounded border border-stone-300 bg-stone-200 px-5 py-3 text-sm font-semibold text-stone-500"
          >
            Agotado · Añadir al carrito
          </button>
        </div>

        <div>
          {notifyRequested ? (
            <p
              role="status"
              className="inline-block rounded-md border border-amber-200 bg-amber-50 px-3.5 py-2 text-sm font-medium text-amber-900"
            >
              Te avisaremos cuando esta edición vuelva a estar disponible.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setNotifyRequested(true)}
              className="cursor-pointer rounded border border-amber-800 px-4 py-2 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
            >
              Avisarme cuando vuelva a estar disponible
            </button>
          )}
        </div>
      </section>
    );
  }

  // Variante 2: Libro digital (eBook) disponible -> sin selector de cantidad física
  if (format === BOOK_FORMATS.DIGITAL) {
    return (
      <section aria-label="Compra de edición digital" className="pt-1">
        <AddToCartButton book={book} />
      </section>
    );
  }

  // Variante 3: Libro físico disponible -> selector de cantidad + añadir al carrito
  const handleQuantityChange = (event) => {
    const parsed = Number.parseInt(event.target.value, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      setQuantity(1);
      return;
    }
    setQuantity(Math.min(parsed, maxStock));
  };

  const handleBulkAdd = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(book);
    }
  };

  return (
    <section aria-label="Compra de edición física" className="flex flex-col gap-2 pt-1">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="book-quantity" className="text-xs font-semibold text-stone-700">
            Cantidad
          </label>
          <input
            id="book-quantity"
            type="number"
            min={1}
            max={maxStock}
            value={quantity}
            onChange={handleQuantityChange}
            className="w-24 rounded border border-stone-300 bg-white px-3 py-2.5 text-stone-900 focus:border-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
          />
        </div>

        {quantity === 1 ? (
          <AddToCartButton book={book} />
        ) : (
          <button
            type="button"
            onClick={handleBulkAdd}
            className="cursor-pointer rounded bg-amber-800 px-5 py-3 font-semibold text-white transition-colors hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            Añadir al carrito ({quantity})
          </button>
        )}
      </div>

      <p className="text-xs text-stone-500">
        Stock disponible: {book.stock} {book.stock === 1 ? "unidad" : "unidades"}
      </p>
    </section>
  );
};

export default BookPurchaseActions;