import { Routes, Route } from "react-router";
import Layout from "./components/Layout/Layout.jsx";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute.jsx";
import Landing from "./views/Landing/Landing.jsx";
import Login from "./views/Login/Login.jsx";
import Home from "./views/Home/Home.jsx";
import BookDetail from "./views/BookDetail/BookDetail.jsx";
import Checkout from "./views/Checkout/Checkout.jsx";
import Profile from "./views/Profile/Profile.jsx";
import NotFound from "./views/NotFound/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/books/:bookId" element={<BookDetail />} />
        {/* Rutas protegidas: sin sesión, PrivateRoute redirige a /login */}
        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
