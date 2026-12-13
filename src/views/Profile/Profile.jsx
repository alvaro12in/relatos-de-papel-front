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

  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold text-amber-900">Mi perfil</h1>

      <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-stone-800">Mis datos</h2>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2">
          {datos.map((dato) => (
            <div key={dato.etiqueta} className="contents">
              <dt className="text-sm text-stone-500">{dato.etiqueta}</dt>
              <dd className="text-stone-900">{dato.valor}</dd>
            </div>
          ))}
        </dl>
      </div>

      <OrderList userId={user.id} />
    </section>
  );
};

export default Profile;
