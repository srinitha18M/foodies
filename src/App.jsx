
import React from "react";

// Import required components from React Router
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

// Import all the page components
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Desserts from "./Desserts";
import "./App.css";
import Aboutus from "./Aboutus";
import Cart from "./Cart";

// Import useSelector to access Redux store data
import { useSelector } from "react-redux";

import CoolDrinks from "./CoolDrinks";
import Register from "./Register";
import Login from "./Login";

function App() {

  // Get cart items from Redux store
  // globalState.cart contains all items added to the cart
  let CartItems = useSelector(globalState => globalState.cart);

  // Get the currently logged-in user from local storage
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Function to logout the user
  let logoutLogics = () => {

    // Remove logged-in user details from local storage
    localStorage.removeItem("loggedInUser");

    // Refresh the page after logout
    window.location.reload();
  }

  return (
    // BrowserRouter is used to enable navigation between pages
    <BrowserRouter>
      <div>

        {/* Navigation bar starts here */}
        <nav className="navbar">

          {/* Website logo and name */}
          <h1 className="brand-logo">
            ✦ FOODIE<span>.</span>
          </h1>

          {/* Links to different pages */}
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/CoolDrinks">Cool Drinks</Link>

          {/* Display cart link along with total number of items */}
          <Link to='/cart'>Cart {CartItems.length}</Link>

          {/* Link to About Us page */}
          <Link to="/aboutus">About Us</Link>

          {/* Check whether a user is logged in or not */}
          {user ? (

            // If user is logged in, display welcome message and logout button
            <>
              {/* Display username using the email before @ symbol */}
              <span>Welcome {user.email.substring(0, user.email.indexOf('@'))}</span>

              {/* Logout button calls logoutLogics function */}
              <button onClick={logoutLogics}>Logout</button>
            </>

          ) : (

            // If user is not logged in, display Login link
            <Link to="/login" className="nav-link">
              <span>Login</span>
            </Link>
          )}

        </nav>
        {/* Navigation bar ends here */}

        {/* Routes define which component should display for each URL */}
        <Routes>

          {/* Redirect the main URL to Home page */}
          <Route path="/" element={<Navigate to="/home" />} />

          {/* Home page */}
          <Route path="/home" element={<Home />} />

          {/* Veg items page */}
          <Route path="/veg" element={<Veg />} />

          {/* Non-Veg items page */}
          <Route path="/nonveg" element={<Nonveg />} />

          {/* Desserts page */}
          <Route path="/desserts" element={<Desserts />} />

          {/* Cool Drinks page */}
          <Route path="/CoolDrinks" element={<CoolDrinks />} />

          {/* Cart page */}
          <Route path="/cart" element={<Cart />} />

          {/* About Us page */}
          <Route path="/aboutus" element={<Aboutus />} />

          {/* Registration page */}
          <Route path="/register" element={<Register />} />

          {/* Login page */}
          <Route path="/login" element={<Login />} />

        </Routes>
        {/* Routes section ends here */}

      </div>
    </BrowserRouter>
  );
}

// Export App component so it can be used in other files
export default App;
