import { useState } from "react";
import { AuthContext } from "./AuthContext.js";
import { users } from "../../data/users.js";

const SESION_KEY = "relatos-de-papel:user";

const leerSesion = () => {
  const guardada = sessionStorage.getItem(SESION_KEY);
  return guardada ? JSON.parse(guardada) : null;
};

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(leerSesion);

  // login y guarda usuario en sessionstorage
  const login = (username, password) => {
    const encontrado = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!encontrado) return false;

    const usuario = { ...encontrado };
    delete usuario.password; // la contraseña no sale del Provider

    setUser(usuario);
    sessionStorage.setItem(SESION_KEY, JSON.stringify(usuario));
    return true;
  };
  // borra usuario en sessionstorage
  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(SESION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
