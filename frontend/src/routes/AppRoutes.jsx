import { Routes, Route, Navigate } from "react-router-dom";
import Register from "../pages/Register";
import Products from "../pages/Products";
import { useSelector } from "react-redux";

const AppRoutes = () => {
  const user = useSelector((s) => s.auth.currentUser);

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/products" /> : <Register />}
      />

      <Route
        path="/products"
        element={user ? <Products /> : <Navigate to="/" />}
      />
    </Routes>
  );
};

export default AppRoutes;
