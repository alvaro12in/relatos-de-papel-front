import { Outlet } from "react-router";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";

// Marco común de todas las vistas: el router pinta la vista de la ruta
// actual en el lugar del <Outlet />.
const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {/* flex-col: así una vista puede estirarse hasta el pie con flex-1 (lo usa Login) */}
      <main className="flex flex-1 flex-col px-5 py-8 sm:px-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
