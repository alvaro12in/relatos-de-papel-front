import { useState } from "react";
import { useLogin } from "../../hooks/useLogin.js";

// Formulario controlado: los dos campos viven en un solo useState con forma de objeto.
const LoginForm = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const { handleLogin, error, loading } = useLogin();

  // Un solo manejador para todos los campos: el atributo name dice cuál cambió.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // sin esto, el navegador recargaría la página al enviar
    handleLogin(form.username, form.password);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-sm flex-col gap-4 rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
    >
      <h1 className="text-2xl font-bold text-amber-900">Iniciar sesión</h1>

      <label className="flex flex-col gap-1 text-sm text-stone-700">
        Usuario
        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          autoComplete="username"
          className="rounded border border-stone-300 px-3 py-2 text-base text-stone-900 focus:border-amber-700 focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-stone-700">
        Contraseña
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
          className="rounded border border-stone-300 px-3 py-2 text-base text-stone-900 focus:border-amber-700 focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="rounded bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded bg-amber-800 px-4 py-2 font-semibold text-white hover:bg-amber-900 disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
};

export default LoginForm;
