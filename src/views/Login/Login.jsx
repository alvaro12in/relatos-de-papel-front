import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../../context/auth/AuthContext.js";
import LoginForm from "../../components/LoginForm/LoginForm.jsx";

// Vista de inicio de sesión (/login).
const Login = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // Si ya hay sesión no tiene sentido el formulario: mismo destino que useLogin.
  if (user) {
    return <Navigate to={location.state?.from ?? "/profile"} replace />;
  }

  // Wireframe "Inicio de sesión": fondo gris hasta el pie y la tarjeta centrada, a 80 px
  // de la cabecera. Los márgenes negativos anulan el padding del <main> (px-5 sm:px-10 py-8)
  // para que el gris llegue a los bordes.
  return (
    <div className="-mx-5 -my-8 flex flex-1 flex-col items-center bg-stone-100 px-4 pt-20 pb-10 sm:-mx-10">
      <LoginForm />
    </div>
  );
};

export default Login;
