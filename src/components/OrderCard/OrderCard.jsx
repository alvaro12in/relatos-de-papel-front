
import { formatearFecha, formatearPrecio } from "../../utils/formato.js";

// Un pedido (o el resumen de uno): título, fecha opcional, libros y total.
// items tiene la forma de los pedidos: [{ bookId, title, quantity, price }].
// Lo usan OrderList (perfil) y Checkout (resumen antes de pagar, sin fecha).
const OrderCard = ({ title, date, items, total }) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <span className="shrink-0 font-bold text-stone-900">{title}</span>
        {date && <span className="text-sm text-stone-500">{formatearFecha(date)}</span>}
      </div>

      <ul className="text-sm text-stone-700">
        {items.map((item) => (
          <li key={item.bookId}>
            {item.title} × {item.quantity}
          </li>
        ))}
      </ul>

      <span className="self-end font-semibold text-amber-900">
        Total: {formatearPrecio(total)}
      </span>
    </div>
  );
};

export default OrderCard;
