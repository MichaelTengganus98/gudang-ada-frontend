import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProductManager from "./pages/ProductManager";
import SellerProductManager from "./pages/SellerProductManager"
import Layout from "./components/overlay";
import BrowseProducts from "./pages/BrowseProducts";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import OrderHistory from "./pages/OrderHistory";

function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <CartProvider user={user}>
      <div className="min-h-screen bg-gray-100 text-black">
        <Routes>
          <Route
            path="/"
            element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />}
          />
          <Route
            path="/login"
            element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/register"
            element={user ? <Navigate to="/dashboard" /> : <Register />}
          />
          <Route element={user ? <Layout onLogout={handleLogout} user={user} /> : <Navigate to="/login" />}>
            <Route
              path="/dashboard"
              element={
                user ? (
                  <Dashboard user={user} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route path="/internal/products" element={<ProductManager user={user} />} />
            <Route path="/seller/products" element={<SellerProductManager user={user} />} />
            <Route path="/seller/orders" element={<OrderHistory user={user} />} />
            <Route path="/buyer/browseProducts" element={<BrowseProducts user={user} />} />
            <Route path="/buyer/cart" element={<Cart user={user} />} />
            <Route path="/buyer/orders" element={<OrderHistory user={user} />} />
          </Route>
        </Routes>
      </div >
    </CartProvider>
  );
}

export default App;