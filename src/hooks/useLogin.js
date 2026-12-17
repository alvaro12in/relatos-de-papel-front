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

  const handleLogin = async (email, password) => {
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Escribe tu correo y tu contraseña.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, ESPERA_MS));
    const correcto = login(email.trim().toLowerCase(), password);
    setLoading(false);

    if (!correcto) {
      setError("Correo o contraseña incorrectos.");
      return;
    }

    navigate(location.state?.from ?? "/profile", { replace: true });
  };

  return { handleLogin, error, loading };
};
