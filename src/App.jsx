
import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";

import "./App.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Desserts from "./Desserts";
import Cart from "./Cart";
import Aboutus from "./Aboutus";
import Register from "./Register";
import Login from "./Login";
import Cooldrinks from "./CoolDrinks";

import { useSelector } from "react-redux";

// Main application content
function AppContent() {

  const cartItems = useSelector(state => state.cart);

  // useNavigate works inside BrowserRouter
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <div className="app">

      {/* Navigation bar */}
      <nav className="navbar">

        <h2 className="brand-logo">
          FOODIE<span>.</span>
        </h2>

        <div>
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/cooldrinks">Cool Drinks</Link>
          <Link to="/aboutus">About Us</Link>

          <Link to="/cart">
            Cart ({cartItems.length})
          </Link>

          {/* Check login status */}
          {user ? (
            <>
              <span>
                Welcome {user.email.split("@")[0]}
              </span>

              {/* Logout button */}
              <button
                onClick={() => {
                  localStorage.removeItem("loggedInUser");
                  setUser(null);
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>

      </nav>

      {/* Application routes */}
      <Routes>

        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/desserts" element={<Desserts />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />

        <Route path="/cart" element={<Cart />} />
        <Route path="/cooldrinks" element={<Cooldrinks />} />

        <Route
          path="/"
          element={<Login setUser={setUser} />}
        />

      </Routes>

    </div>
  );
}

// BrowserRouter wrapper
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
