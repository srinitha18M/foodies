
import React, { useState } from "react";

// Import routing components from react-router-dom
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";

// Import CSS file
import "./App.css";

// Import all page components
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Desserts from "./Desserts";
import Cart from "./Cart";
import AboutUs from "./AboutUs";
import Register from "./Register";
import Login from "./Login";
import Cooldrinks from "./CoolDrinks";

// Import useSelector to access Redux store
import { useSelector } from "react-redux";

// Main application content
function AppContent() {

  // Get cart items from Redux store
  const cartItems = useSelector(state => state.cart);

  // Used to navigate between pages
  const navigate = useNavigate();

  // Store logged-in user details using useState
  const [user, setUser] = useState(() => {

    // Get saved user details from localStorage
    const savedUser = localStorage.getItem("loggedInUser");

    // If user exists, convert JSON data into JavaScript object
    // Otherwise, return null
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Function to perform logout operation
  const logoutLogics = () => {

    // Remove logged-in user details from localStorage
    localStorage.removeItem("loggedInUser");

    // Update user state to null
    setUser(null);

    // Navigate to login page
    navigate("/login");
  };

  return (
    <div className="app">

      {/* Navigation bar */}
      <nav className="navbar">

        {/* Website heading */}
        <h2>☕ Cafe Delight</h2>

        <div>

          {/* Navigation links to different pages */}
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/cooldrinks">Cool Drinks</Link>
          <Link to="/aboutus">About Us</Link>

          {/* Display cart link with number of products */}
          <Link to="/cart">
            Cart ({cartItems.length})
          </Link>

          {/* Check whether a user is logged in */}
          {user ? (
            <>
              {/* Display username from email */}
              <span>
                Welcome {user.email.split("@")[0]}
              </span>

              {/* Logout button */}
              <button onClick={logoutLogics}>
                Logout
              </button>
            </>
          ) : (
            // Display login link if user is not logged in
            <Link to="/login">Login</Link>
          )}

        </div>

      </nav>

      {/* Routes are used to display different pages */}
      <Routes>

        {/* Home page route */}
        <Route path="/home" element={<Home />} />

        {/* Vegetarian food page route */}
        <Route path="/veg" element={<Veg />} />

        {/* Non-vegetarian food page route */}
        <Route path="/nonveg" element={<Nonveg />} />

        {/* Desserts page route */}
        <Route path="/desserts" element={<Desserts />} />

        {/* About Us page route */}
        <Route path="/aboutus" element={<AboutUs />} />

        {/* Registration page route */}
        <Route path="/register" element={<Register />} />

        {/* Login page route and pass setUser as a prop */}
        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />

        {/* Cart page route */}
        <Route path="/cart" element={<Cart />} />

        {/* Cool Drinks page route */}
        <Route path="/cooldrinks" element={<Cooldrinks />} />

        {/* Default route displays Login page */}
        <Route
          path="/"
          element={<Login setUser={setUser} />}
        />

      </Routes>

    </div>
  );
}

// Main App component
function App() {

  return (
    // BrowserRouter enables navigation between pages
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

// Export App component
export default App;