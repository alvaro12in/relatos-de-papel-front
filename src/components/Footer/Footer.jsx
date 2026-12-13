const Footer = () => {
  const anio = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-stone-100">
      <p className="px-5 py-4 sm:px-10 text-center text-sm text-stone-500">
        © {anio} Relatos de Papel · Grupo 16 · Actividad 1 de Desarrollo Web Full Stack (UNIR)
      </p>
    </footer>
  );
};

export default Footer;
