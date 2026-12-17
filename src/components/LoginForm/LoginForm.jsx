import { useState } from "react";
import { useLogin } from "../../hooks/useLogin.js";

// Formulario controlado: los dos campos viven en un solo useState con forma de objeto.
const LoginForm = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { handleLogin, error, loading } = useLogin();

  // Un solo manejador para todos los campos: el atributo name dice cuál cambió.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // sin esto, el navegador recargaría la página al enviar
    handleLogin(form.email, form.password);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[480px] flex-col gap-4 rounded-xl border border-stone-200 bg-white p-10 shadow-sm"
    >
      <h1 className="text-2xl font-bold text-amber-900">Inicia sesión para continuar</h1>
      <p className="text-sm text-stone-500">
        Entra con tu correo para ver tu perfil y finalizar tus compras. Los libros de tu carrito se
        conservarán.
      </p>

      <label className="flex flex-col gap-1.5 text-sm font-semibold text-stone-600">
        Correo electrónico
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          placeholder="nombre@correo.com"
          className="h-12 rounded-md border border-stone-300 px-3 text-base font-normal text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-semibold text-stone-600">
        Contraseña
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
          placeholder="••••••••"
          className="h-12 rounded-md border border-stone-300 px-3 text-base font-normal text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="h-13 rounded-md bg-amber-800 font-bold text-white hover:bg-amber-900 disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Entrando…" : "Iniciar sesión"}
      </button>
    </form>
  );
};

export default LoginForm;
