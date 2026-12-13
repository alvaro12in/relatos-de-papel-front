import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AuthContext } from "../context/auth/AuthContext.js";

// Espera simulada, como si el login fuera una petición al back-end (en la A2 será un fetch).
const ESPERA_MS = 500;

// Custom hook del login: lo usa el LoginForm.
export const useLogin = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (username, password) => {
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Escribe tu usuario y tu contraseña.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, ESPERA_MS));
    const correcto = login(username.trim(), password);
    setLoading(false);

    if (!correcto) {
      setError("Usuario o contraseña incorrectos.");
      return;
    }

    // Vuelve a la ruta protegida que dejó PrivateRoute en state.from; si no hay, al perfil.
    // replace: el formulario de login no queda en el historial.
    navigate(location.state?.from ?? "/profile", { replace: true });
  };

  return { handleLogin, error, loading };
};
