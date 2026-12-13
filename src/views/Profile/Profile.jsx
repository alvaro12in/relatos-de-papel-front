import { useContext } from "react";
import { AuthContext } from "../../context/auth/AuthContext.js";
import OrderList from "../../components/OrderList/OrderList.jsx";

// Vista de perfil (/profile, protegida): datos del usuario y sus últimos 5 pedidos.
// No comprueba si hay user: PrivateRoute solo deja llegar aquí con sesión.
const Profile = () => {
  const { user } = useContext(AuthContext);

  const datos = [
    { etiqueta: "Nombre", valor: user.name },
    { etiqueta: "Usuario", valor: user.username },
    { etiqueta: "Correo", valor: user.email },
  ];

  // Sin wireframe propio: copia la distribución de "Search Page" (título con línea debajo,
  // columna lateral de 300 px y lista a la derecha). En pantallas estrechas, una columna.
  return (
    <section className="flex flex-col gap-8">
      <header className="border-b border-stone-200 pb-3">
        <h1 className="text-3xl font-bold text-amber-900">Mi perfil</h1>
        <p className="text-stone-600">Tus datos y tus últimos pedidos</p>
      </header>

      <div className="grid items-start gap-5 md:grid-cols-[300px_1fr]">
        <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-stone-800">Mis datos</h2>
          <dl className="flex flex-col gap-3">
            {datos.map((dato) => (
              <div key={dato.etiqueta}>
                <dt className="text-sm font-semibold text-stone-500">{dato.etiqueta}</dt>
                <dd className="break-words text-stone-900">{dato.valor}</dd>
              </div>
            ))}
          </dl>
        </div>

        <OrderList userId={user.id} />
      </div>
    </section>
  );
};

export default Profile;
