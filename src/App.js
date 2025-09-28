import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Contact from "./Components/Buyer/Navbar/Contact.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import SellerHome from "./Pages/SellerHome";
import SellerContact from "./Components/Seller/SellerContact.jsx";
import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WishlistPage from "./Pages/WishlistPage";
import CartPage from './Pages/Cart.jsx';
import AboutUs from './Pages/AboutUs.jsx';




function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  // Update state whenever localStorage changes in THIS tab
  useEffect(() => {
    const updateUser = () => {
      setUser(JSON.parse(localStorage.getItem("user")));
    };

    // Run once on mount
    updateUser();

    // Override setItem & removeItem to trigger state update
    const originalSetItem = localStorage.setItem;
    const originalRemoveItem = localStorage.removeItem;

    localStorage.setItem = function (key, value) {
      originalSetItem.apply(this, arguments);
      updateUser();
    };

    localStorage.removeItem = function (key) {
      originalRemoveItem.apply(this, arguments);
      updateUser();
    };

    return () => {
      localStorage.setItem = originalSetItem;
      localStorage.removeItem = originalRemoveItem;
    };
  }, []);

  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={
            user ? (
              user.role === "seller" ? (
                <Navigate to="/seller-home" replace />
              ) : (
                <Navigate to="/home" replace />
              )
            ) : (
              <Register />
            )
          }
        />

        {/* Buyer routes */}
        <Route
          path="/home"
          element={
            user ? (
              user.role === "buyer" ? <Home /> : <Navigate to="/seller-home" replace />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/wishlist"
          element={
            user ? (
              user.role === "buyer" ? <WishlistPage /> : <Navigate to="/seller-home" replace />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="/cart" element={<CartPage />} /> 
        <Route
          path="/contact"
          element={
            user ? (
              user.role === "buyer" ? <Contact /> : <Navigate to="/seller-home" replace />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Seller routes */}
        <Route
          path="/seller-home"
          element={
            user ? (
              user.role === "seller" ? <SellerHome /> : <Navigate to="/home" replace />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/SellerContact"
          element={
            user ? (
              user.role === "seller" ? <SellerContact /> : <Navigate to="/home" replace />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
  path="/about"
  element={
    user ? (
      user.role === "buyer" || user.role === "seller" ? <AboutUs /> : <Navigate to="/" replace />
    ) : (
      <Navigate to="/" replace />
    )
  }
/>
      </Routes>

      {/* toast container */}
      <ToastContainer position="top-right" autoClose={3000} />

    </Router>
  );
}

export default App;