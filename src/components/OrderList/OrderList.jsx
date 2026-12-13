import { useEffect, useState } from "react";
import { orders } from "../../data/orders.js";
import OrderCard from "../OrderCard/OrderCard.jsx";

// Espera simulada, como si los pedidos vinieran del back-end (en la A2 será un fetch).
const ESPERA_MS = 500;
const MAX_PEDIDOS = 5;

// Últimos pedidos de un usuario. Lo usa Profile: <OrderList userId={user.id} />
const OrderList = ({ userId }) => {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Se ejecuta después de pintar y cada vez que cambia userId.
  useEffect(() => {
    const temporizador = setTimeout(() => {
      const ultimos = orders
        .filter((pedido) => pedido.userId === userId) // filter devuelve un array nuevo...
        .sort((a, b) => b.date.localeCompare(a.date)) // ...así sort no toca orders. Más reciente primero
        .slice(0, MAX_PEDIDOS);
      setPedidos(ultimos);
      setCargando(false);
    }, ESPERA_MS);

    // Limpieza: si el componente desaparece antes de tiempo, se cancela el temporizador.
    return () => clearTimeout(temporizador);
  }, [userId]);

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-stone-800">
        Mis últimos {MAX_PEDIDOS} pedidos
      </h2>

      {cargando ? (
        <p className="text-stone-500">Cargando pedidos…</p>
      ) : pedidos.length === 0 ? (
        <p className="text-stone-500">Todavía no tienes pedidos.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-stone-200">
          {pedidos.map((pedido) => (
            <li key={pedido.id} className="py-4 first:pt-0 last:pb-0">
              <OrderCard
                title={`Pedido #${pedido.id}`}
                date={pedido.date}
                items={pedido.items}
                total={pedido.total}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderList;
