import { Routes, Route } from "react-router";
import Layout from "./components/Layout/Layout.jsx";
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
        {/* /checkout y /profile se protegerán con PrivateRoute */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
