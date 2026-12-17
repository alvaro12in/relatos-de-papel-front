import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../context/auth/AuthContext.js";
import { useCart } from "../../hooks/useCart.js";
import { formatearPrecio } from "../../utils/formato.js";

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const { items, total, count, clearCart } = useCart();
  const navigate = useNavigate();

  const pagar = () => {
    window.alert("Pedido realizado");
    clearCart();
    navigate("/home");
  };

  const tarjeta = "rounded-xl border border-stone-200 bg-white p-6 shadow-sm";

  return (
    <section className="flex flex-col gap-8">
      <header className="border-b border-stone-200 pb-3">
        <h1 className="text-3xl font-bold text-amber-900">Resumen del pedido</h1>
        <p className="text-stone-600">Revisa tu pedido antes de pagar</p>
      </header>

      {items.length === 0 ? (
        <div className={`${tarjeta} flex flex-col items-center gap-4 p-10 text-center`}>
          <p className="text-stone-600">Tu carrito está vacío: no hay nada que pagar.</p>
          <Link
            to="/home"
            className="rounded bg-amber-800 px-5 py-2.5 font-semibold text-white hover:bg-amber-900"
          >
            Ver libros
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-5 md:grid-cols-[1fr_360px]">
          {/* Columna izquierda: libros y dirección */}
          <div className="flex flex-col gap-5">
            <div className={tarjeta}>
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-semibold text-stone-800">Tus libros ({count})</h2>
                <Link to="/home" className="text-sm text-stone-600 underline hover:text-amber-800">
                  Modificar carrito
                </Link>
              </div>

              <ul className="divide-y divide-stone-200">
                {items.map(({ book, quantity }) => (
                  <li key={book.id} className="flex items-center gap-4 py-4 last:pb-0">
                    <img
                      src={book.cover}
                      alt=""
                      className="h-16 w-12 shrink-0 rounded border border-stone-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-stone-900">{book.title}</p>
                      <p className="text-sm text-stone-500">{book.author}</p>
                      <p className="text-sm font-semibold text-stone-600">Cant. {quantity}</p>
                    </div>
                    <span className="shrink-0 font-semibold text-stone-900">
                      {formatearPrecio(book.price * quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={tarjeta}>
              <h2 className="mb-3 text-lg font-semibold text-stone-800">Dirección de envío</h2>
              <div className="rounded-md border border-stone-300 px-4 py-3">
                <p className="font-semibold text-stone-900">{user.name}</p>
                <p className="text-sm text-stone-600">{user.address}</p>
              </div>
            </div>
          </div>

          {/* Columna derecha: total y botón de pago */}
          <div className={`${tarjeta} flex flex-col gap-4`}>
            <h2 className="text-lg font-semibold text-stone-800">Tu pedido</h2>
            <div className="flex items-baseline justify-between border-t border-stone-200 pt-4">
              <span className="text-lg font-bold text-stone-900">Total</span>
              <span className="text-xl font-bold text-amber-900">{formatearPrecio(total)}</span>
            </div>
            <button
              type="button"
              onClick={pagar}
              className="h-13 cursor-pointer rounded-md bg-amber-800 font-bold text-white hover:bg-amber-900"
            >
              Pagar
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Checkout;
