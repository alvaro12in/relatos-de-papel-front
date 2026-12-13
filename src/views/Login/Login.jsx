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

  return <LoginForm />;
};

export default Login;
