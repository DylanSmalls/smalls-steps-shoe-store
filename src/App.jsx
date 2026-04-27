import './App.css'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { supabase } from "./supabaseClient";
import { useState, useEffect } from "react";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Products from "./pages/Products.jsx";
import Profile from "./pages/Profile.jsx";
import Admin from "./pages/Admin.jsx";
import Checkout from "./pages/Checkout.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  return (
    <BrowserRouter>
      <div>
        <h1>Smalls' Steps Shoe Store</h1>
        <p>A shoe store for sneakers, casual shoes, and athletic footwear.</p>
      </div>

      <nav>
        <Link to="/">Home</Link> |{" "}
        {!user && (
          <>
            <Link to="/login">Login</Link> |{" "}
            <Link to="/register">Register</Link> |{" "}
          </>
        )}
        <Link to="/products">Products</Link> |{" "}
        <Link to="/checkout">Checkout ({cart.length})</Link> |{" "}
        <Link to="/profile">Profile</Link> |{" "}
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products cart={cart} setCart={setCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
        
      </Routes>

      {user && (
        <button onClick={() => supabase.auth.signOut()}>
          Logout
        </button>
      )}
    </BrowserRouter>
  );
}

export default App;